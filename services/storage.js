// Serviço de Armazenamento Híbrido (LocalStorage com suporte a async para futura integração Firebase)
const STORAGE_KEY_CANTORES = 'escala_cantores';
const STORAGE_KEY_HINOS = 'escala_hinos';
const STORAGE_KEY_ESCALAS = 'escala_escalas';
const STORAGE_KEY_AUTH = 'escala_auth_user';

export const StorageService = {
    // --- CANTORES ---
    async getCantores() {
        try {
            const data = localStorage.getItem(STORAGE_KEY_CANTORES);
            return data ? JSON.parse(data) : [
                { id: '1', nome: 'Ana Beatriz', ativo: true },
                { id: '2', nome: 'Carlos Eduardo', ativo: true },
                { id: '3', nome: 'Mariana Souza', ativo: true },
                { id: '4', nome: 'Lucas Gabriel', ativo: true }
            ];
        } catch (e) {
            console.error('Erro ao buscar cantores:', e);
            return [];
        }
    },

    async saveCantor(nome) {
        const cantores = await this.getCantores();
        const novoCantor = {
            id: 'c_' + Date.now(),
            nome: nome.trim(),
            ativo: true,
            dataCadastro: new Date().toISOString()
        };
        cantores.push(novoCantor);
        cantores.sort((a, b) => a.nome.localeCompare(b.nome));
        localStorage.setItem(STORAGE_KEY_CANTORES, JSON.stringify(cantores));
        return novoCantor;
    },

    async deleteCantor(id) {
        let cantores = await this.getCantores();
        cantores = cantores.filter(c => c.id !== id);
        localStorage.setItem(STORAGE_KEY_CANTORES, JSON.stringify(cantores));
        return true;
    },

    // --- HINOS ---
    async getHinos() {
        try {
            const data = localStorage.getItem(STORAGE_KEY_HINOS);
            return data ? JSON.parse(data) : [
                { id: 'h1', titulo: 'Grandioso És Tu', tom: 'G', versao: 'Harpa Cristã / Tradicional', link: '', obs: 'Sempre cantar com tom congregacional' },
                { id: 'h2', titulo: 'Em Fervente Oração', tom: 'C', versao: 'Harpa Cristã', link: '', obs: '' },
                { id: 'h3', titulo: 'Bondade de Deus', tom: 'A', versao: 'Isaias Saad', link: 'https://youtube.com', obs: 'Solo forte' }
            ];
        } catch (e) {
            console.error('Erro ao buscar hinos:', e);
            return [];
        }
    },

    async saveHino(hinoData) {
        const hinos = await this.getHinos();
        const novoHino = {
            id: 'h_' + Date.now(),
            titulo: hinoData.titulo.trim(),
            tom: hinoData.tom.trim().toUpperCase(),
            versao: hinoData.versao.trim(),
            link: hinoData.link ? hinoData.link.trim() : '',
            obs: hinoData.obs ? hinoData.obs.trim() : '',
            dataCadastro: new Date().toISOString()
        };
        hinos.push(novoHino);
        hinos.sort((a, b) => a.titulo.localeCompare(b.titulo));
        localStorage.setItem(STORAGE_KEY_HINOS, JSON.stringify(hinos));
        return novoHino;
    },

    async deleteHino(id) {
        let hinos = await this.getHinos();
        hinos = hinos.filter(h => h.id !== id);
        localStorage.setItem(STORAGE_KEY_HINOS, JSON.stringify(hinos));
        return true;
    },

    // --- ESCALAS (Sprint 2) ---
    async getEscalas() {
        try {
            const data = localStorage.getItem(STORAGE_KEY_ESCALAS);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Erro ao buscar escalas:', e);
            return [];
        }
    },

    async saveEscala(escalaData) {
        const escalas = await this.getEscalas();
        const novaEscala = {
            id: 'esc_' + Date.now(),
            dataDomingo: escalaData.dataDomingo,
            cantorPrincipal: escalaData.cantorPrincipal,
            backingVocals: escalaData.backingVocals || [],
            hinos: escalaData.hinos || [],
            observacoes: escalaData.observacoes ? escalaData.observacoes.trim() : '',
            criadaEm: new Date().toISOString()
        };
        escalas.push(novaEscala);
        escalas.sort((a, b) => new Date(b.dataDomingo) - new Date(a.dataDomingo));
        localStorage.setItem(STORAGE_KEY_ESCALAS, JSON.stringify(escalas));
        return novaEscala;
    },

    async deleteEscala(id) {
        let escalas = await this.getEscalas();
        escalas = escalas.filter(e => e.id !== id);
        localStorage.setItem(STORAGE_KEY_ESCALAS, JSON.stringify(escalas));
        return true;
    },

    // Motor de Alerta Inteligente de Histórico de Hinos (US-04)
    async verificarHistoricoHino(hinoId) {
        const escalas = await this.getEscalas();
        const hoje = new Date();
        let ultimaVez = null;

        for (const esc of escalas) {
            const contemHino = esc.hinos && esc.hinos.some(h => h.id === hinoId);
            if (contemHino) {
                const dataEscala = new Date(esc.dataDomingo + 'T00:00:00');
                if (dataEscala < hoje) {
                    const diffTime = Math.abs(hoje - dataEscala);
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    const diffWeeks = Math.floor(diffDays / 7);
                    
                    ultimaVez = {
                        dataDomingo: esc.dataDomingo,
                        diasAtras: diffDays,
                        semanasAtras: diffWeeks
                    };
                    break;
                }
            }
        }
        return ultimaVez;
    },

    // --- AUTH / ADMIN ---
    isAdminAuthenticated() {
        return localStorage.getItem(STORAGE_KEY_AUTH) === 'true';
    },

    setAdminAuthenticated(status) {
        localStorage.setItem(STORAGE_KEY_AUTH, status ? 'true' : 'false');
    }
};
