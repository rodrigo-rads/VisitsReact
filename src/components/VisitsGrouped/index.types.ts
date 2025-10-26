import { Visit } from "../../types/types";

export interface VisitsGroupProps {
    date: string;
    visits: Visit[];
    onEdit: (visit: Visit) => void;
    onMarkDone: (visit: Visit) => void;
    onCloseDay: (date: string) => void;
}