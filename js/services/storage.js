import { db, collection, getDocs, addDoc, deleteDoc, doc } from "./firebase-config.js";

const STORAGE_KEY_CANTORES = "escala_cantores";
const STORAGE_KEY_HINOS = "escala_hinos";
const STORAGE_KEY_ESCALAS = "escala_escalas";
const STORAGE_KEY_AUTH = "escala_auth_user";

export const StorageService = {
    async getCantores() {
        try {
            if (db) {
                const querySnapshot = await getDocs(collection(db, "cantores"));
                if (!querySnapshot.empty) {
                    const cantores = [];
                    querySnapshot.forEach((docSnap) => {
                        cantores.push({ id: docSnap.id, ...docSnap.data() });
                    });
                    cantores.sort((a, b) => a.nome.localeCompare(b.nome));
                    localStorage.setItem(STORAGE_KEY_CANTORES, JSON.stringify(cantores));
                    return cantores;
                }
            }
        } catch (e) {
            console.warn("Usando cache local de cantores (Offline):", e);
        }
        const data = localStorage.getItem(STORAGE_KEY_CANTORES);
        return data ? JSON.parse(data) : [
            { id: "1", nome: "Ana Beatriz", ativo: true },
            { id: "2", nome: "Carlos Eduardo", ativo: true },
            { id: "3", nome: "Mariana Souza", ativo: true },
            { id: "4", nome: "Lucas Gabriel", ativo: true }
        ];
    },

    async saveCantor(nome) {
        const novoCantor = {
            nome: nome.trim(),
            ativo: true,
            dataCadastro: new Date().toISOString()
        };
        try {
            if (db) {
                const docRef = await addDoc(collection(db, "cantores"), novoCantor);
                novoCantor.id = docRef.id;
            }
        } catch (e) {
            console.warn("Salvando cantor apenas localmente:", e);
            novoCantor.id = "c_" + Date.now();
        }
        
        const cantores = await this.getCantores();
        if (!cantores.some(c => c.nome.toLowerCase() === novoCantor.nome.toLowerCase())) {
            cantores.push(novoCantor);
        }
        cantores.sort((a, b) => a.nome.localeCompare(b.nome));
        localStorage.setItem(STORAGE_KEY_CANTORES, JSON.stringify(cantores));
        return novoCantor;
    },

    async deleteCantor(id) {
        try {
            if (db && !id.startsWith("c_")) {
                await deleteDoc(doc(db, "cantores", id));
            }
        } catch (e) {
            console.warn("Erro ao deletar do Firestore:", e);
        }
        let cantores = await this.getCantores();
        cantores = cantores.filter(c => c.id !== id);
        localStorage.setItem(STORAGE_KEY_CANTORES, JSON.stringify(cantores));
        return true;
    },

    async getHinos() {
        try {
            if (db) {
                const querySnapshot = await getDocs(collection(db, "hinos"));
                if (!querySnapshot.empty) {
                    const hinos = [];
                    querySnapshot.forEach((docSnap) => {
                        hinos.push({ id: docSnap.id, ...docSnap.data() });
                    });
                    hinos.sort((a, b) => a.titulo.localeCompare(b.titulo));
                    localStorage.setItem(STORAGE_KEY_HINOS, JSON.stringify(hinos));
                    return hinos;
                }
            }
        } catch (e) {
            console.warn("Usando cache local de hinos (Offline):", e);
        }
        const data = localStorage.getItem(STORAGE_KEY_HINOS);
        return data ? JSON.parse(data) : [
            { id: "h1", titulo: "Grandioso És Tu", tom: "G", versao: "Harpa Cristã / Tradicional", link: "", obs: "Sempre cantar com tom congregacional" },
            { id: "h2", titulo: "Em Fervente Oração", tom: "C", versao: "Harpa Cristã", link: "", obs: "" },
            { id: "h3", titulo: "Bondade de Deus", tom: "A", versao: "Isaias Saad", link: "https://youtube.com", obs: "Solo forte" }
        ];
    },

    async saveHino(hinoData) {
        const novoHino = {
            titulo: hinoData.titulo.trim(),
            tom: hinoData.tom.trim().toUpperCase(),
            versao: hinoData.versao.trim(),
            link: hinoData.link ? hinoData.link.trim() : "",
            obs: hinoData.obs ? hinoData.obs.trim() : "",
            dataCadastro: new Date().toISOString()
        };
        try {
            if (db) {
                const docRef = await addDoc(collection(db, "hinos"), novoHino);
                novoHino.id = docRef.id;
            }
        } catch (e) {
            console.warn("Salvando hino apenas localmente:", e);
            novoHino.id = "h_" + Date.now();
        }

        const hinos = await this.getHinos();
        hinos.push(novoHino);
        hinos.sort((a, b) => a.titulo.localeCompare(b.titulo));
        localStorage.setItem(STORAGE_KEY_HINOS, JSON.stringify(hinos));
        return novoHino;
    },

    async deleteHino(id) {
        try {
            if (db && !id.startsWith("h_")) {
                await deleteDoc(doc(db, "hinos", id));
            }
        } catch (e) {
            console.warn("Erro ao deletar hino do Firestore:", e);
        }
        let hinos = await this.getHinos();
        hinos = hinos.filter(h => h.id !== id);
        localStorage.setItem(STORAGE_KEY_HINOS, JSON.stringify(hinos));
        return true;
    },

    async getEscalas() {
        try {
            if (db) {
                const querySnapshot = await getDocs(collection(db, "escalas"));
                if (!querySnapshot.empty) {
                    const escalas = [];
                    querySnapshot.forEach((docSnap) => {
                        escalas.push({ id: docSnap.id, ...docSnap.data() });
                    });
                    escalas.sort((a, b) => new Date(b.dataDomingo) - new Date(a.dataDomingo));
                    localStorage.setItem(STORAGE_KEY_ESCALAS, JSON.stringify(escalas));
                    return escalas;
                }
            }
        } catch (e) {
            console.warn("Usando cache local de escalas (Offline):", e);
        }
        const data = localStorage.getItem(STORAGE_KEY_ESCALAS);
        return data ? JSON.parse(data) : [];
    },

    async saveEscala(escalaData) {
        const novaEscala = {
            dataDomingo: escalaData.dataDomingo,
            cantorPrincipal: escalaData.cantorPrincipal,
            backingVocals: escalaData.backingVocals || [],
            hinos: escalaData.hinos || [],
            observacoes: escalaData.observacoes ? escalaData.observacoes.trim() : "",
            criadaEm: new Date().toISOString()
        };
        try {
            if (db) {
                const docRef = await addDoc(collection(db, "escalas"), novaEscala);
                novaEscala.id = docRef.id;
            }
        } catch (e) {
            console.warn("Salvando escala apenas localmente:", e);
            novaEscala.id = "esc_" + Date.now();
        }

        const escalas = await this.getEscalas();
        escalas.push(novaEscala);
        escalas.sort((a, b) => new Date(b.dataDomingo) - new Date(a.dataDomingo));
        localStorage.setItem(STORAGE_KEY_ESCALAS, JSON.stringify(escalas));
        return novaEscala;
    },

    async deleteEscala(id) {
        try {
            if (db && !id.startsWith("esc_")) {
                await deleteDoc(doc(db, "escalas", id));
            }
        } catch (e) {
            console.warn("Erro ao deletar escala do Firestore:", e);
        }
        let escalas = await this.getEscalas();
        escalas = escalas.filter(e => e.id !== id);
        localStorage.setItem(STORAGE_KEY_ESCALAS, JSON.stringify(escalas));
        return true;
    },

    async verificarHistoricoHino(hinoId) {
        const escalas = await this.getEscalas();
        const hoje = new Date();
        let ultimaVez = null;

        for (const esc of escalas) {
            const contemHino = esc.hinos && esc.hinos.some(h => h.id === hinoId);
            if (contemHino) {
                const dataEscala = new Date(esc.dataDomingo + "T00:00:00");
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

    isAdminAuthenticated() {
        return localStorage.getItem(STORAGE_KEY_AUTH) === "true";
    },

    setAdminAuthenticated(status) {
        localStorage.setItem(STORAGE_KEY_AUTH, status ? "true" : "false");
    }
};


