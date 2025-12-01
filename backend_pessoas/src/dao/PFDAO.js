import PF from '../models/PF.js';

export default {
  list: async (filter = {}) => PF.find(filter).populate(['endereco', 'telefones', 'titulo']),
  getById: async (id) => PF.findById(id).populate(['endereco', 'telefones', 'titulo']),
  create: async (data) => {
    if (!data?.data) throw new Error('Campo "data" (nascimento) é obrigatório.');
    return PF.create(data);
  },
  update: async (id, data) => {
    if (data?.data === undefined) throw new Error('Campo "data" (nascimento) deve ser informado.');
    return PF.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },
  remove: async (id) => PF.findByIdAndDelete(id),
};