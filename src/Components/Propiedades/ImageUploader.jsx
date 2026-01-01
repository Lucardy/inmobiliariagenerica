import React, { useState, useRef } from 'react';
import { FaUpload, FaTrash, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import './ImageUploader.css';

const ImageUploader = ({ 
    imagenes, 
    previewUrls, 
    uploading, 
    uploadProgress = null, // { current: number, total: number, currentFile: string }
    onImageUpload, 
    onRemoveImage, 
    disabled = false 
}) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [validationErrors, setValidationErrors] = useState([]);
    const fileInputRef = useRef(null);
    
    // Validar archivos antes de subir
    const validateFiles = (files) => {
        const errors = [];
        const maxSize = 5 * 1024 * 1024; // 5MB
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'];
        
        Array.from(files).forEach((file, index) => {
            if (file.size > maxSize) {
                errors.push(`${file.name}: El archivo es demasiado grande (máximo 5MB)`);
            }
            if (!allowedTypes.includes(file.type)) {
                errors.push(`${file.name}: Tipo de archivo no permitido. Solo JPG, PNG, WEBP y AVIF`);
            }
        });
        
        setValidationErrors(errors);
        return errors.length === 0;
    };
    
    const handleFileChange = (e) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;
        
        if (validateFiles(files)) {
            onImageUpload(e);
        } else {
            // Limpiar el input para permitir seleccionar de nuevo
            e.target.value = '';
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        if (!disabled && !uploading) {
            setIsDragOver(true);
        }
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        
        if (disabled || uploading) return;

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            // Crear un evento sintético para usar la función existente
            const syntheticEvent = {
                target: {
                    files: files
                }
            };
            onImageUpload(syntheticEvent);
        }
    };

    const handleClick = () => {
        if (!disabled && !uploading) {
            fileInputRef.current?.click();
        }
    };

    return (
        <div className="form-section">
            <label>Imágenes de la Propiedad:</label>
            <div className="image-upload-container">
                <div 
                    className={`image-upload-area ${isDragOver ? 'drag-over' : ''} ${uploading ? 'uploading' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={handleClick}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/jpeg,image/jpg,image/png,image/webp,image/avif"
                        onChange={handleFileChange}
                        disabled={disabled || uploading}
                        id="image-upload"
                        style={{ display: 'none' }}
                    />
                    <div className={`upload-button ${disabled || uploading ? 'disabled' : ''}`}>
                        <FaUpload />
                        {uploading ? 'Subiendo...' : 'Subir Imágenes'}
                    </div>
                    <p className="upload-hint">
                        {isDragOver ? 'Suelta las imágenes aquí' : 'Arrastra y suelta imágenes aquí o haz clic para seleccionar'}
                    </p>
                    <p className="upload-formats">
                        Formatos: JPG, PNG, WEBP, AVIF. Máximo 5MB por imagen.
                    </p>
                    
                    {/* Errores de validación */}
                    {validationErrors.length > 0 && (
                        <div className="upload-validation-errors">
                            {validationErrors.map((error, index) => (
                                <div key={index} className="validation-error">
                                    <FaExclamationCircle />
                                    <span>{error}</span>
                                </div>
                            ))}
                        </div>
                    )}
                    
                    {/* Barra de progreso */}
                    {uploading && uploadProgress && (
                        <div className="upload-progress-container">
                            <div className="upload-progress-bar">
                                <div 
                                    className="upload-progress-fill"
                                    style={{ width: `${(uploadProgress.current / uploadProgress.total) * 100}%` }}
                                />
                            </div>
                            <p className="upload-progress-text">
                                Subiendo {uploadProgress.current} de {uploadProgress.total} imágenes
                                {uploadProgress.currentFile && ` - ${uploadProgress.currentFile}`}
                            </p>
                        </div>
                    )}
                </div>

                {previewUrls.length > 0 && (
                    <div className="image-preview-container">
                        <h4>Imágenes ({previewUrls.length}):</h4>
                        <div className="image-grid">
                            {previewUrls.map((url, index) => (
                                <div key={index} className="image-preview-item">
                                    <img 
                                        src={url} 
                                        alt={`Imagen ${index + 1}`}
                                        className="image-preview"
                                        loading="lazy"
                                    />
                                    <button
                                        type="button"
                                        className="remove-image-btn"
                                        onClick={() => onRemoveImage(index)}
                                        disabled={disabled}
                                        aria-label={`Eliminar imagen ${index + 1}`}
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImageUploader; 