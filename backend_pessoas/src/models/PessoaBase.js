import mongoose from 'mongoose';

const { Schema } = mongoose;

// Campo "data" obrigatório: PF => nascimento, PJ => registro
export const pessoaBaseFields = {
  nome: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  data: { type: Date, required: true }, // chave da atividade
};

export const PessoaBaseSchema = new Schema(pessoaBaseFields, {
  _id: false, // usado apenas como base, sem _id próprio
});