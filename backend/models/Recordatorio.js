// =========================================
// SUGARFREE — models/Recordatorio.js
// =========================================

const mongoose = require('mongoose');

const RecordatorioSchema = new mongoose.Schema({
  paciente: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Paciente',
    required: true
  },
  medicamento: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Medicamento',
    required: true
  },
  cuidador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  hora:    { type: String, required: true },
  dias:    {
    type: [String],
    enum: ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'],
    default: ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom']
  },
  mensaje: { type: String, default: '' },
  activo:  { type: Boolean, default: true }
}, { timestamps: true });

// Índice para buscar rápido por cuidador
RecordatorioSchema.index({ cuidador: 1, activo: 1 });
RecordatorioSchema.index({ paciente: 1 });

module.exports = mongoose.model('Recordatorio', RecordatorioSchema);