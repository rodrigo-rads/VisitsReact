import React from "react";
import { ButtonGroup, DoneButton, EditButton, ListContainer, StatusBadge, VisitCard } from "./styles";
import { VisitListProps } from "./index.types";

const VisitList: React.FC<VisitListProps> = ({ list, onEdit, onMarkDone, getMinutes }) => {
  const formatCep = (cepStr: string): string => {
    if (!cepStr) return ""
    let cepMask = cepStr.replace(/\D/g, '')
    return cepMask.replace(/(\d{5})(\d)/, '$1-$2')
  }

  return (
    <ListContainer>
      {list.map(v => (
        <VisitCard key={v.id} status={v.status}>
          <div>
            <div>
              <p>Formulários: {v.qtdFormularios} </p>
              <p>Produtos: {v.qtdProdutos} </p>
              <p>Duração: {getMinutes(v)} min</p>
              <p>{v.logradouro}, {v.numero} - {formatCep(v.cep)}</p>
              <p>{v.bairro}, {v.cidade} - {v.uf}</p>
            </div>
          </div>

          <div>
            {!v.status ? (
              <ButtonGroup>
                <EditButton onClick={() => onEdit(v)}>Editar</EditButton>
                <DoneButton onClick={() => onMarkDone(v)}>Concluir</DoneButton>
              </ButtonGroup>
            ) : (
              <StatusBadge>Concluída</StatusBadge>
            )}
          </div>
        </VisitCard>
      ))}
    </ListContainer>
  );
};

export default VisitList;
