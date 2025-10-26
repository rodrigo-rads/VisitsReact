import styled from "styled-components";

export const ListContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

export const VisitCard = styled.div<{ status?: boolean }>`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    background: ${({ status }) => (status ? "#e7fce7" : "#f5f5f5")};
    border: 1px solid ${({ status }) => (status ? "#8bc34a" : "#ddd")};
    border-radius: 10px;
    padding: 12px 16px;
    transition: 0.2s;

    .info {
        flex: 1;
    }

    .details p {
        margin: 2px 0;
        font-size: 0.9rem;
    }

    .actions {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
`;

export const EditButton = styled.button`
    background-color: #2196f3;
    color: white;
    border: none;
    padding: 6px 10px;
    border-radius: 8px;
    cursor: pointer;
    &:hover {
        background-color: #1976d2;
    }
`;

export const DoneButton = styled.button`
    background-color: #4caf50;
    color: white;
    border: none;
    padding: 6px 10px;
    border-radius: 8px;
    cursor: pointer;
    &:hover {
        background-color: #388e3c;
    }
`;

export const StatusBadge = styled.span`
    color: #4caf50;
    font-weight: bold;
`;
