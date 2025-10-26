import React, { useState } from "react";
import { Visit } from "../../types/types";
import VisitsGroup from "../../components/VisitsGrouped";
import { Button } from "./styles";
import VisitModal from "../../components/Modal";


const VisitsPage: React.FC = () => {
    const [visits, setVisits] = useState<Visit[]>([]);
    const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openEditModal = (visit: Visit) => {
        setSelectedVisit(visit);
        setIsModalOpen(true);
    };

    const markAsDone = (visit: Visit) => {
        setVisits(prev =>
            prev.map(v =>
                v.id === visit.id ? { ...v, status: true } : v
            )
        );
    };

    const closeModal = () => {
        setSelectedVisit(null);
        setIsModalOpen(false);
    };

    const saveVisit = (updated: Visit) => {
        setVisits(prev => {
            const exists = prev.some(v => v.id === updated.id);
            if (exists) {
                return prev.map(v => (v.id === updated.id ? updated : v));
            }
            return [...prev, updated];
        });
        closeModal();
    };

    const grouped = visits.reduce((acc, visit) => {
        const date = visit.data;
        if (!acc[date]) acc[date] = [];
        acc[date].push(visit);
        return acc;
    }, {} as Record<string, Visit[]>);

    const addDays = (dateStr: string, days: number): string => {
        const d = new Date(dateStr);
        d.setDate(d.getDate() + days);
        return d.toISOString().split("T")[0];
    }

    const getVisitMinutes = (v: Visit): number => {
        return v.qtdFormularios * 15 + v.qtdProdutos * 5;
    }

    const handleCloseDay = (date: string) => {
        const pendentes = visits.filter(v => v.data === date && !v.status);
        if (pendentes.length === 0) return alert("Nenhuma visita pendente para mover.");

        const outrasDatas = visits.filter(v => v.data !== date);

        let dataDestino = addDays(date, 1);

        const novasVisitas: Visit[] = [];

        const agrupar = (data: string) =>
            outrasDatas.filter(v => v.data === data).reduce((acc, v) => acc + getVisitMinutes(v), 0);

        for (const visita of pendentes) {
            let minutosVisita = getVisitMinutes(visita);
            let ocupacaoDia = agrupar(dataDestino);

            while (ocupacaoDia + minutosVisita > 480) {
                dataDestino = addDays(dataDestino, 1);
                ocupacaoDia = agrupar(dataDestino);
            }

            novasVisitas.push({ ...visita, data: dataDestino });
        }

        const atualizadas = [
            ...outrasDatas,
            ...novasVisitas,
            ...visits.filter(v => v.data === date && v.status),
        ];

        setVisits(atualizadas);
    };

    return (
        <div style={{ padding: "20px" }}>
            <Button onClick={() => setIsModalOpen(true)}>Nova Visita</Button>
            {Object.entries(grouped).map(([date, list]) => (
                <VisitsGroup
                    key={date}
                    date={date}
                    visits={list}
                    onEdit={openEditModal}
                    onMarkDone={markAsDone}
                    onCloseDay={handleCloseDay}
                />
            ))}

            {isModalOpen && (
                <VisitModal
                    visit={selectedVisit}
                    visits={visits}
                    onClose={closeModal}
                    onSave={saveVisit}
                />
            )}
        </div>
    );
};

export default VisitsPage;
