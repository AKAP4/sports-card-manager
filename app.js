class CardManager {
    constructor() {
        this.cards = [];
        this.currentView = 'list';
        this.editingCardId = null;
        this.deleteCardId = null;

        this.init();
    }

    init() {
        this.loadCards();
        this.setupEventListeners();
        this.renderView();
    }

    loadCards() {
        const storedCards = localStorage.getItem('cards');
        if (storedCards) {
            this.cards = JSON.parse(storedCards);
        }
    }

    saveCards() {
        localStorage.setItem('cards', JSON.stringify(this.cards));
    }

    setupEventListeners() {
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', (e) => {
                this.switchView(e.target.dataset.view);
            });
        });

        document.getElementById('card-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveCard();
        });

        document.getElementById('cancel-button').addEventListener('click', () => {
            this.resetForm();
            this.switchView('list');
        });

        document.getElementById('confirm-delete').addEventListener('click', () => {
            this.confirmDelete();
        });

        document.getElementById('cancel-delete').addEventListener('click', () => {
            this.closeDeleteModal();
        });
    }

    switchView(viewName) {
        document.querySelectorAll('.tab-button').forEach(button => {
            button.classList.remove('active');
            if (button.dataset.view === viewName) {
                button.classList.add('active');
            }
        });

        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        document.getElementById(`${viewName}-view`).classList.add('active');
        this.currentView = viewName;

        this.renderView();
    }

    renderView() {
        if (this.currentView === 'list') {
            this.renderCardList();
        } else if (this.currentView === 'stats') {
            this.renderStats();
        }
    }

    renderCardList() {
        const container = document.getElementById('cards-container');

        if (this.cards.length === 0) {
            container.innerHTML = '<p style="text-align: center; padding: 40px;">No cards in collection yet. Add one!</p>';
            return;
        }

        container.innerHTML = this.cards.map(card => `
            <div class="card-item">
                <h3>${this.escapeHtml(card.player)}</h3>
                <p><strong>Sport:</strong> ${this.escapeHtml(card.sport)}</p>
                <p><strong>Team:</strong> ${this.escapeHtml(card.team)}</p>
                <p><strong>Year:</strong> ${card.year}</p>
                <p><strong>Brand:</strong> ${this.escapeHtml(card.brand)}</p>
                <p><strong>Card Number:</strong> ${this.escapeHtml(card.cardNumber)}</p>
                <p><strong>Value:</strong> $${card.value.toFixed(2)}</p>
                <div class="card-actions">
                    <button class="button button-edit" onclick="app.editCard(${card.id})">Edit</button>
                    <button class="button button-delete" onclick="app.deleteCard(${card.id})">Delete</button>
                </div>
            </div>
        `).join('');
    }

    editCard(id) {
        const card = this.cards.find(c => c.id === id);
        if (!card) return;

        this.editingCardId = id;

        document.getElementById('card-id').value = card.id;
        document.getElementById('card-player').value = card.player;
        document.getElementById('card-sport').value = card.sport;
        document.getElementById('card-team').value = card.team;
        document.getElementById('card-year').value = card.year;
        document.getElementById('card-brand').value = card.brand;
        document.getElementById('card-number').value = card.cardNumber;
        document.getElementById('card-value').value = card.value;

        document.getElementById('form-title').textContent = 'Edit Card';
        this.switchView('form');
    }

    saveCard() {
        const formData = {
            player: document.getElementById('card-player').value.trim(),
            sport: document.getElementById('card-sport').value,
            team: document.getElementById('card-team').value.trim(),
            year: parseInt(document.getElementById('card-year').value),
            brand: document.getElementById('card-brand').value.trim(),
            cardNumber: document.getElementById('card-number').value.trim(),
            value: parseFloat(document.getElementById('card-value').value)
        };

        if (!this.validateCard(formData)) {
            return;
        }

        if (this.editingCardId) {
            const index = this.cards.findIndex(c => c.id === this.editingCardId);
            if (index !== -1) {
                this.cards[index] = { ...this.cards[index], ...formData };
            }
        } else {
            const newCard = {
                id: this.generateId(),
                ...formData
            };
            this.cards.push(newCard);
        }

        this.saveCards();
        this.resetForm();
        this.switchView('list');
    }

    validateCard(data) {
        if (!data.player) {
            alert('Player name is required');
            return false;
        }
        if (!data.sport) {
            alert('Sport is required');
            return false;
        }
        if (!data.team) {
            alert('Team is required');
            return false;
        }
        if (data.year < 1900 || data.year > 2025) {
            alert('Year must be between 1900 and 2025');
            return false;
        }
        if (!data.brand) {
            alert('Brand is required');
            return false;
        }
        if (!data.cardNumber) {
            alert('Card number is required');
            return false;
        }
        if (data.value < 0 || data.value > 1000000) {
            alert('Value must be between $0 and $1,000,000');
            return false;
        }
        return true;
    }

    deleteCard(id) {
        this.deleteCardId = id;
        document.getElementById('delete-modal').classList.add('active');
    }

    confirmDelete() {
        if (this.deleteCardId) {
            this.cards = this.cards.filter(c => c.id !== this.deleteCardId);
            this.saveCards();
            this.deleteCardId = null;
            this.closeDeleteModal();
            this.renderView();
        }
    }

    closeDeleteModal() {
        document.getElementById('delete-modal').classList.remove('active');
        this.deleteCardId = null;
    }

    resetForm() {
        document.getElementById('card-form').reset();
        document.getElementById('card-id').value = '';
        this.editingCardId = null;
        document.getElementById('form-title').textContent = 'Add New Card';
    }

    generateId() {
        return this.cards.length > 0
            ? Math.max(...this.cards.map(c => c.id)) + 1
            : 1;
    }

    renderStats() {
        const total = this.cards.length;
        const totalValue = this.cards.reduce((sum, card) => sum + card.value, 0);

        document.getElementById('total-cards').textContent = total;
        document.getElementById('total-value').textContent = `$${totalValue.toFixed(2)}`;
    }

    escapeHtml(text) {
        const div = document.createEle