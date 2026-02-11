const ActivitySchema = new mongoose.Schema({
    title: String,
    description: String,
    pointsValue: { type: Number, default: 1 },
    category: String, // Ejemplo: 'Ecología', 'Taller'
    imageUrl: String // Para la imagen del recuadro
});