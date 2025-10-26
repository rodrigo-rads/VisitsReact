import { Visit } from "../../types/types";


export interface VisitModalProps {
    visit?: Visit | null;
    visits: Visit[];
    onClose: () => void;
    onSave: (visit: Visit) => void;
}

export type VisitFormValues = {
    id: number;
    data: string;
    qtdFormularios: number;
    qtdProdutos: number;
    cep: string;
    uf: string;
    cidade: string;
    bairro: string;
    logradouro: string;
    numero: number;
    status: boolean;
};