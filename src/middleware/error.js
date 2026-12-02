export const notFound = (req, res) => res.status(404).json({ message: 'Endpoint not found' });
export const errorHandler = (err, req, res, next) => { const status = err.status || (['ValidationError', 'CastError', 'MulterError'].includes(err.name) ? 400 : err.code === 11000 ? 409 : 500); if (status === 500)
    console.error(err); res.status(status).json({ message: status === 500 ? 'Internal server error' : err.message }); };
