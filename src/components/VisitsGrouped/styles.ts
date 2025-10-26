import styled from "styled-components";

export const GroupContainer = styled.div`
  background: #fff;
  margin-bottom: 1rem;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
`;
export const GroupHeader = styled.div`
  background: #1976d2;
  color: white;
  padding: 0.75rem 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ProgressContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-top: 0.5rem;
`;

export const ProgressBar = styled.div<{ percent: number }>`
    width: 100%;
    height: 10px;
    background: #e0e0e0;
    border-radius: 5px;
    overflow: hidden;
    margin-top: 6px;

    &::after {
        content: "";
        display: block;
        height: 100%;
        width: ${({ percent }) => `${percent}%`};
        background: ${({ percent }) =>
        percent < 60 ? "#f44336" : percent > 90 ? "#4caf50" : "#2196f3"};
        transition: width 0.3s ease;
    }
`;


export const Content = styled.div`
  padding: 1rem;
`;

export const Button = styled.button`
  background-color: #fff;
  color: #1976d2;
  border: 2px solid #fff;
  border-radius: 6px;
  padding: 0.3rem 0.8rem;
  font-weight: bold;
  transition: background 0.2s;
  &:hover {
    background-color: rgba(255,255,255,0.2);
  }
`;
