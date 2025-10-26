import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display:flex;
  align-items:center;
  justify-content:center;
  padding:16px;
`;

export const ModalContainer = styled.div`
  width: 480px;
  max-width: 100%;
  background: #fff;
  border-radius: 12px;
  padding: 20px;
`;

export const Row = styled.div`
  display:flex;
  flex-direction:column;
  margin-bottom:10px;

  label { font-weight:600; margin-bottom:6px; }
  input { padding:8px; border:1px solid #ddd; border-radius:6px; }
`;

export const TempoInfo = styled.p`
  text-align:right; font-weight:600; color:#444;
`;

export const ButtonGroup = styled.div`
  display:flex; justify-content:flex-end; gap:8px; margin-top:12px;
`;

export const Button = styled.button<{ secondary?: boolean }>`
  padding:8px 12px; border-radius:8px; font-weight:600; border:none;
  background: ${({ secondary }) => (secondary ? "#bbb" : "#1976d2")};
  color:white; cursor:pointer;
  &:disabled { opacity:0.6; cursor:not-allowed; }
`;
