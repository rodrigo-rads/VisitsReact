import React from "react";
import { Visit } from "../../types/types";
import VisitList from "../VisitsList";
import { Button, Content, GroupContainer, GroupHeader, ProgressBar, ProgressContainer } from "./styles";
import { VisitsGroupProps } from "./index.types";

const VisitsGroup: React.FC<VisitsGroupProps> = ({ date, visits, onEdit, onMarkDone, onCloseDay }) => {
    const getMinutes = (v: Visit) => v.qtdFormularios * 15 + v.qtdProdutos * 5;

    const formatDateDisplay = (dateStr: string): string => {
        const [year, month, day] = dateStr.split('-');
        return `${day}/${month}/${year}`;
    }

    const totalMin = visits.reduce((acc, v) => acc + getMinutes(v), 0);
    const concludedMin = visits
        .filter(v => v.status)
        .reduce((acc, v) => acc + getMinutes(v), 0);

    const percentAgendado = Math.min((totalMin / 480) * 100, 100);
    const percentConcluido = totalMin === 0 ? 0 : (concludedMin / totalMin) * 100;

    return (
        <GroupContainer>
            <GroupHeader>
                <div>
                    <strong>{formatDateDisplay(date)}</strong>
                </div>
                <Button onClick={() => onCloseDay(date)}>Fechar Dia</Button>
            </GroupHeader>

            <Content>
                <ProgressContainer>
                    <div><strong>Ocupação diária:</strong></div>
                    <ProgressBar percent={percentAgendado} />
                    <small>{totalMin} / 480 minutos</small>
                </ProgressContainer>

                <ProgressContainer>
                    <div><strong>Progresso concluído:</strong></div>
                    <ProgressBar percent={percentConcluido} color={percentConcluido < 60 ? 'red' : percentConcluido > 90 ? 'green' : 'blue'} />
                    <small>{percentConcluido.toFixed(1)}%</small>
                </ProgressContainer>
            </Content>

            <Content>
                <VisitList
                    list={visits}
                    getMinutes={getMinutes}
                    onEdit={onEdit}
                    onMarkDone={onMarkDone}
                />
            </Content>
        </GroupContainer>
    );
};

export default VisitsGroup;