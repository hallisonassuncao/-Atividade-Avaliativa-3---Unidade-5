import PJ from '../models/PJ.js';

export default {
  list: async (filter = {}) => PJ.find(filter).populate(['endereco', 'telefones', 'ie']),
  getById: async (id) => PJ.findById(id).populate(['endereco', 'telefones', 'ie']),
  create: async (data) => {
    if (!data?.data) throw new Error('Campo "data" (registro) é obrigatório.');
    return PJ.create(data);
  },
  update: async (id, data) => {
    if (data?.data === undefined) throw new Error('Campo "data" (registro) deve ser informado.');
    return PJ.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },
  remove: async (id) => PJ.findByIdAndDelete(id),
};