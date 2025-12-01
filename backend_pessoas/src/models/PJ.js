import mongoose from 'mongoose';
import { PessoaBaseSchema } from './PessoaBase.js';

const { Schema, model } = mongoose;

const PJSchema = new Schema(
  {
    ...PessoaBaseSchema.obj,
    cnpj: { type: String, required: true, unique: true, trim: true },
    // relacionamentos já existentes no projeto (se aplicável)
    endereco: { type: Schema.Types.ObjectId, ref: 'Endereco' },
    telefones: [{ type: Schema.Types.ObjectId, ref: 'Telefone' }],
    ie: { type: Schema.Types.ObjectId, ref: 'IE' },
  },
  { timestamps: true }
);

// Validação semântica (opcional): registro pode ser passado ou presente
PJSchema.path('data').validate(function (value) {
  // Aceita presente e passado; rejeita muito no futuro (ex.: +1 dia)
  const nowPlusOneDay = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return value <= nowPlusOneDay;
}, 'Data de registro não pode ser excessivamente futura.');

export default model('PJ', PJSchema);