import mongoose from 'mongoose';
import { PessoaBaseSchema } from './PessoaBase.js';

const { Schema, model } = mongoose;

const PFSchema = new Schema(
  {
    ...PessoaBaseSchema.obj,
    cpf: { type: String, required: true, unique: true, trim: true },
    // relacionamentos já existentes no projeto (se aplicável)
    endereco: { type: Schema.Types.ObjectId, ref: 'Endereco' },
    telefones: [{ type: Schema.Types.ObjectId, ref: 'Telefone' }],
    titulo: { type: Schema.Types.ObjectId, ref: 'Titulo' },
  },
  { timestamps: true }
);

// Validação semântica (opcional): nascimento não pode ser futuro
PFSchema.path('data').validate(function (value) {
  return value <= new Date();
}, 'Data de nascimento não pode ser futura.');

export default model('PF', PFSchema);