import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

import { Visit } from "../../types/types";
import { Button, ButtonGroup, ModalContainer, Overlay, Row, TempoInfo } from "./styles";
import { VisitFormValues, VisitModalProps } from "./index.types";

const emptyVisitForm: VisitFormValues = {
    id: 0,
    data: "",
    qtdFormularios: 0,
    qtdProdutos: 0,
    cep: "",
    uf: "",
    cidade: "",
    bairro: "",
    logradouro: "",
    numero: 0,
    status: false,
};

const mapVisitToForm = (v: Visit): VisitFormValues => {
    return {
        id: v.id ?? "",
        data: v.data ?? "",
        qtdFormularios: v.qtdFormularios ?? 0,
        qtdProdutos: v.qtdProdutos ?? 0,
        cep: v.cep ?? "",
        uf: v.uf ?? "",
        cidade: v.cidade ?? "",
        bairro: v.bairro ?? "",
        logradouro: v.logradouro ?? "",
        numero: v.numero ?? 0,
        status: v.status ?? false,
    };
}

const VisitModal: React.FC<VisitModalProps> = ({ visit, visits, onClose, onSave }) => {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { isValid },
    } = useForm<VisitFormValues>({
        mode: "onChange",
        defaultValues: visit ? mapVisitToForm(visit) : emptyVisitForm,
    });

    useEffect(() => {
        if (visit) reset(mapVisitToForm(visit));
        else reset(emptyVisitForm);
    }, [visit, reset]);

    const cep = watch("cep");
    const qtdFormularios = watch("qtdFormularios");
    const qtdProdutos = watch("qtdProdutos");

    const [loadingCEP, setLoadingCEP] = useState(false);
    const [addressLocked, setAddressLocked] = useState(false);

    useEffect(() => {
        const clean = cep?.replace(/\D/g, "") ?? "";
        if (clean.length === 8) {
            fetchCep(clean);
        } else {
            setValue("uf", "");
            setValue("cidade", "");
            setValue("bairro", "");
            setValue("logradouro", "");
            setAddressLocked(false);
        }
    }, [cep]);

    const fetchCep = async (cleanCep: string) => {
        try {
            setLoadingCEP(true);
            setAddressLocked(true);
            const { data } = await axios.get(`https://viacep.com.br/ws/${cleanCep}/json/`);
            if (data.erro) {
                alert("CEP não encontrado");
                setAddressLocked(false);
                setValue("uf", "");
                setValue("cidade", "");
                setValue("bairro", "");
                setValue("logradouro", "");
                return;
            }
            setValue("uf", data.uf ?? "");
            setValue("cidade", data.localidade ?? "");
            setValue("bairro", data.bairro ?? "");
            setValue("logradouro", data.logradouro ?? "");
            if (!data.bairro || !data.logradouro) setAddressLocked(false);
        } catch (err) {
            console.error(err);
            alert("Erro ao buscar CEP");
            setAddressLocked(false);
        } finally {
            setLoadingCEP(false);
        }
    }

    const getMinutes = (qtdForm: number, qtdProd: number) => qtdForm * 15 + qtdProd * 5;

    const onSubmit = (values: VisitFormValues) => {
        if (!values.data) {
            alert("Informe uma data válida");
            return;
        }

        const visitasMesmoDia = visits.filter((v) => v.data === values.data);

        const minutosExistentes = visitasMesmoDia.reduce((acc, v) => {
            const mForm = v.qtdFormularios * 15;
            const mProd = v.qtdProdutos * 5;
            return acc + mForm + mProd;
        }, 0);

        const tempo = getMinutes(values.qtdFormularios, values.qtdProdutos);

        if (minutosExistentes + tempo > 480) {
            alert("A visita excede 8 horas máximas do dia (480min).");
            return;
        }

        const visitToSave: Visit = {
            ...values,
            id: values.id || Math.floor(Math.random() * 1000000),
        };

        onSave(visitToSave);
    };

    return (
        <Overlay>
            <ModalContainer>
                <h2>{visit ? "Editar Visita" : "Nova Visita"}</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                        <label>Data</label>
                        <input type="date" {...register("data", { required: true })} />
                    </Row>
                    <Row>
                        <label>Qtd. Formulários</label>
                        <input
                            type="number"
                            {...register("qtdFormularios", { valueAsNumber: true, required: true })}
                            min={0}
                        />
                    </Row>
                    <Row>
                        <label>Qtd. Produtos</label>
                        <input
                            type="number"
                            {...register("qtdProdutos", { valueAsNumber: true, required: true })}
                            min={0}
                        />
                    </Row>
                    <Row>
                        <label>CEP</label>
                        <input {...register("cep", { required: true })} maxLength={9} placeholder="Somente números" />
                    </Row>
                    <Row>
                        <label>UF</label>
                        <input {...register("uf")} readOnly />
                    </Row>
                    <Row>
                        <label>Cidade</label>
                        <input {...register("cidade")} readOnly />
                    </Row>
                    <Row>
                        <label>Bairro</label>
                        <input {...register("bairro", { required: true })} readOnly={addressLocked} />
                    </Row>
                    <Row>
                        <label>Logradouro</label>
                        <input {...register("logradouro", { required: true })} readOnly={addressLocked} />
                    </Row>
                    <Row>
                        <label>Número</label>
                        <input
                            type="number"
                            {...register("numero", { valueAsNumber: true, required: true })}
                            min={0}
                        />
                    </Row>
                    <TempoInfo>Duração estimada: {getMinutes(qtdFormularios, qtdProdutos)} min</TempoInfo>
                    <ButtonGroup>
                        <Button type="button" onClick={onClose} secondary>
                            Cancelar
                        </Button>
                        <Button type="submit" disabled={!isValid || loadingCEP}>
                            {visit ? "Salvar" : "Cadastrar"}
                        </Button>
                    </ButtonGroup>
                </form>
            </ModalContainer>
        </Overlay>
    );
};

export default VisitModal;