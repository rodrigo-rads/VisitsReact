import { Visit } from "../../types/types";

export interface VisitListProps {
    list: Visit[];
    onEdit: (visit: Visit) => void;
    onMarkDone: (visit: Visit) => void;
    getMinutes: (visit: Visit) => number;
}