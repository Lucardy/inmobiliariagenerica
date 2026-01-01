/**
 * Reglas de validación centralizadas para formularios
 * Sincronizadas con las reglas del backend (api/utils/ValidationRules.php)
 */

// =====================================================
// REGLAS DE VALIDACIÓN PARA PROPIEDADES
// =====================================================

export const PROPIEDAD_VALIDATION_RULES = {
    titulo: {
        required: true,
        minLength: 3,
        maxLength: 200,
        message: {
            required: 'El título es requerido',
            minLength: 'El título debe tener al menos 3 caracteres',
            maxLength: 'El título no puede exceder 200 caracteres'
        }
    },
    descripcion: {
        required: false,
        minLength: 10,
        maxLength: 5000,
        message: {
            minLength: 'La descripción debe tener al menos 10 caracteres',
            maxLength: 'La descripción no puede exceder 5000 caracteres'
        }
    },
    tipo_propiedad_id: {
        required: true,
        type: 'integer',
        min: 1,
        message: {
            required: 'Debe seleccionar un tipo de propiedad',
            type: 'El tipo de propiedad debe ser válido',
            min: 'Debe seleccionar un tipo de propiedad válido'
        }
    },
    operacion: {
        required: true,
        in: ['venta', 'alquiler', 'alquiler_temporal'],
        message: {
            required: 'Debe seleccionar una operación',
            in: 'La operación seleccionada no es válida'
        }
    },
    precio: {
        required: true,
        type: 'numeric',
        min: 0,
        message: {
            required: 'El precio es requerido',
            type: 'El precio debe ser un número válido',
            min: 'El precio debe ser mayor o igual a 0'
        }
    },
    precio_oferta: {
        required: false,
        type: 'numeric',
        min: 0,
        validate: (value, formData) => {
            if (value && formData.precio && parseFloat(value) >= parseFloat(formData.precio)) {
                return 'El precio de oferta debe ser menor que el precio original';
            }
            return null;
        },
        message: {
            type: 'El precio de oferta debe ser un número válido',
            min: 'El precio de oferta debe ser mayor o igual a 0'
        }
    },
    expensas: {
        required: false,
        type: 'numeric',
        min: 0,
        message: {
            type: 'Las expensas deben ser un número válido',
            min: 'Las expensas deben ser mayor o igual a 0'
        }
    },
    moneda: {
        required: true,
        in: ['USD', 'ARS', 'EUR'],
        message: {
            required: 'Debe seleccionar una moneda',
            in: 'La moneda seleccionada no es válida'
        }
    },
    habitaciones: {
        required: false,
        type: 'integer',
        min: 0,
        max: 50,
        message: {
            type: 'Las habitaciones deben ser un número entero',
            min: 'Las habitaciones deben ser mayor o igual a 0',
            max: 'El número de habitaciones no puede exceder 50'
        }
    },
    banos: {
        required: false,
        type: 'integer',
        min: 0,
        max: 20,
        message: {
            type: 'Los baños deben ser un número entero',
            min: 'Los baños deben ser mayor o igual a 0',
            max: 'El número de baños no puede exceder 20'
        }
    },
    metros_cuadrados: {
        required: false,
        type: 'numeric',
        min: 0,
        max: 100000,
        message: {
            type: 'Los metros cuadrados deben ser un número válido',
            min: 'Los metros cuadrados deben ser mayor o igual a 0',
            max: 'Los metros cuadrados no pueden exceder 100,000'
        }
    },
    ambientes: {
        required: false,
        type: 'integer',
        min: 0,
        max: 30,
        message: {
            type: 'Los ambientes deben ser un número entero',
            min: 'Los ambientes deben ser mayor o igual a 0',
            max: 'El número de ambientes no puede exceder 30'
        }
    },
    ano_construccion: {
        required: false,
        type: 'integer',
        min: 1800,
        max: new Date().getFullYear() + 1,
        message: {
            type: 'El año de construcción debe ser un número entero',
            min: 'El año de construcción debe ser mayor o igual a 1800',
            max: `El año de construcción no puede ser mayor a ${new Date().getFullYear() + 1}`
        }
    },
    direccion: {
        required: false,
        maxLength: 255,
        message: {
            maxLength: 'La dirección no puede exceder 255 caracteres'
        }
    },
    barrio: {
        required: false,
        maxLength: 100,
        message: {
            maxLength: 'El barrio no puede exceder 100 caracteres'
        }
    },
    ciudad: {
        required: false,
        maxLength: 100,
        message: {
            maxLength: 'La ciudad no puede exceder 100 caracteres'
        }
    },
    provincia: {
        required: false,
        maxLength: 100,
        message: {
            maxLength: 'La provincia no puede exceder 100 caracteres'
        }
    },
    codigo_postal: {
        required: false,
        pattern: /^[A-Z0-9\s-]{3,10}$/i,
        message: {
            pattern: 'El código postal no tiene un formato válido'
        }
    },
    google_maps_url: {
        required: false,
        type: 'url',
        maxLength: 500,
        message: {
            type: 'La URL de Google Maps debe ser una URL válida',
            maxLength: 'La URL no puede exceder 500 caracteres'
        }
    },
    codigo_referencia: {
        required: false,
        maxLength: 50,
        pattern: /^[A-Z0-9-]+$/i,
        message: {
            maxLength: 'El código de referencia no puede exceder 50 caracteres',
            pattern: 'El código de referencia solo puede contener letras, números y guiones'
        }
    },
    destacada_hasta: {
        required: false,
        type: 'date',
        validate: (value) => {
            if (value) {
                const fecha = new Date(value);
                const hoy = new Date();
                hoy.setHours(0, 0, 0, 0);
                if (fecha < hoy) {
                    return 'La fecha de destacada hasta no puede ser anterior a hoy';
                }
            }
            return null;
        },
        message: {
            type: 'La fecha debe ser válida',
            date: 'La fecha debe ser válida'
        }
    },
    latitud: {
        required: false,
        type: 'numeric',
        min: -90,
        max: 90,
        message: {
            type: 'La latitud debe ser un número válido',
            min: 'La latitud debe estar entre -90 y 90',
            max: 'La latitud debe estar entre -90 y 90'
        }
    },
    longitud: {
        required: false,
        type: 'numeric',
        min: -180,
        max: 180,
        message: {
            type: 'La longitud debe ser un número válido',
            min: 'La longitud debe estar entre -180 y 180',
            max: 'La longitud debe estar entre -180 y 180'
        }
    }
};

// =====================================================
// REGLAS DE VALIDACIÓN PARA VENDER PROPIEDAD
// =====================================================

export const VENDER_PROPIEDAD_VALIDATION_RULES = {
    nombre: {
        required: true,
        minLength: 2,
        maxLength: 100,
        pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
        message: {
            required: 'El nombre es requerido',
            minLength: 'El nombre debe tener al menos 2 caracteres',
            maxLength: 'El nombre no puede exceder 100 caracteres',
            pattern: 'El nombre solo puede contener letras y espacios'
        }
    },
    apellido: {
        required: true,
        minLength: 2,
        maxLength: 100,
        pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
        message: {
            required: 'El apellido es requerido',
            minLength: 'El apellido debe tener al menos 2 caracteres',
            maxLength: 'El apellido no puede exceder 100 caracteres',
            pattern: 'El apellido solo puede contener letras y espacios'
        }
    },
    telefono: {
        required: true,
        pattern: /^[\d\s\-\+\(\)]+$/,
        minLength: 8,
        maxLength: 20,
        message: {
            required: 'El teléfono es requerido',
            pattern: 'El teléfono debe contener solo números y caracteres válidos',
            minLength: 'El teléfono debe tener al menos 8 caracteres',
            maxLength: 'El teléfono no puede exceder 20 caracteres'
        }
    },
    email: {
        required: true,
        type: 'email',
        maxLength: 255,
        message: {
            required: 'El email es requerido',
            type: 'El email debe tener un formato válido',
            maxLength: 'El email no puede exceder 255 caracteres'
        }
    },
    direccion: {
        required: true,
        minLength: 5,
        maxLength: 255,
        message: {
            required: 'La dirección es requerida',
            minLength: 'La dirección debe tener al menos 5 caracteres',
            maxLength: 'La dirección no puede exceder 255 caracteres'
        }
    },
    tipo_propiedad: {
        required: true,
        in: ['casa', 'departamento', 'terreno', 'local_comercial', 'cabaña', 'campo', 'otro'],
        message: {
            required: 'Debe seleccionar un tipo de propiedad',
            in: 'El tipo de propiedad seleccionado no es válido'
        }
    },
    metros_cuadrados: {
        required: false,
        type: 'numeric',
        min: 0,
        message: {
            type: 'Los metros cuadrados deben ser un número válido',
            min: 'Los metros cuadrados deben ser mayor o igual a 0'
        }
    },
    habitaciones: {
        required: false,
        type: 'integer',
        min: 0,
        message: {
            type: 'Las habitaciones deben ser un número entero',
            min: 'Las habitaciones deben ser mayor o igual a 0'
        }
    },
    banos: {
        required: false,
        type: 'integer',
        min: 0,
        message: {
            type: 'Los baños deben ser un número entero',
            min: 'Los baños deben ser mayor o igual a 0'
        }
    },
    descripcion: {
        required: false,
        maxLength: 2000,
        message: {
            maxLength: 'La descripción no puede exceder 2000 caracteres'
        }
    }
};

// =====================================================
// FUNCIONES DE VALIDACIÓN
// =====================================================

/**
 * Valida un campo según sus reglas
 * @param {string} fieldName - Nombre del campo
 * @param {any} value - Valor a validar
 * @param {Object} rules - Reglas de validación
 * @param {Object} formData - Datos completos del formulario (para validaciones cruzadas)
 * @returns {string|null} Mensaje de error o null si es válido
 */
export const validateField = (fieldName, value, rules, formData = {}) => {
    const rule = rules[fieldName];
    if (!rule) return null;

    // Caso especial: destacada_hasta solo se valida si destacada es true
    if (fieldName === 'destacada_hasta' && !formData.destacada) {
        return null;
    }

    // Validar campo requerido
    if (rule.required) {
        if (value === null || value === undefined || value === '' || 
            (Array.isArray(value) && value.length === 0)) {
            return rule.message?.required || `${fieldName} es requerido`;
        }
    }

    // Si el campo no es requerido y está vacío, no validar más
    if (!rule.required && (value === null || value === undefined || value === '')) {
        return null;
    }

    // Validar tipo
    if (rule.type) {
        const typeError = validateType(value, rule.type);
        if (typeError) {
            return rule.message?.type || typeError;
        }
    }

    // Validar longitud mínima
    if (rule.minLength && typeof value === 'string' && value.length < rule.minLength) {
        return rule.message?.minLength || `Debe tener al menos ${rule.minLength} caracteres`;
    }

    // Validar longitud máxima
    if (rule.maxLength && typeof value === 'string' && value.length > rule.maxLength) {
        return rule.message?.maxLength || `No puede exceder ${rule.maxLength} caracteres`;
    }

    // Validar valor mínimo
    if (rule.min !== undefined && rule.min !== null) {
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue < rule.min) {
            return rule.message?.min || `Debe ser mayor o igual a ${rule.min}`;
        }
    }

    // Validar valor máximo
    if (rule.max !== undefined && rule.max !== null) {
        const numValue = parseFloat(value);
        if (!isNaN(numValue) && numValue > rule.max) {
            return rule.message?.max || `Debe ser menor o igual a ${rule.max}`;
        }
    }

    // Validar valores permitidos
    if (rule.in && !rule.in.includes(value)) {
        return rule.message?.in || `Debe ser uno de: ${rule.in.join(', ')}`;
    }

    // Validar patrón (regex)
    if (rule.pattern && typeof value === 'string') {
        if (!rule.pattern.test(value)) {
            return rule.message?.pattern || 'El formato no es válido';
        }
    }

    // Validación personalizada
    if (rule.validate && typeof rule.validate === 'function') {
        const customError = rule.validate(value, formData);
        if (customError) {
            return customError;
        }
    }

    return null;
};

/**
 * Valida el tipo de dato
 * @param {any} value - Valor a validar
 * @param {string} type - Tipo esperado
 * @returns {string|null} Mensaje de error o null
 */
const validateType = (value, type) => {
    switch (type) {
        case 'string':
            if (typeof value !== 'string') {
                return 'Debe ser texto';
            }
            break;
        case 'integer':
            if (!Number.isInteger(Number(value)) || isNaN(value)) {
                return 'Debe ser un número entero';
            }
            break;
        case 'numeric':
            if (isNaN(value) || value === '') {
                return 'Debe ser un número válido';
            }
            break;
        case 'boolean':
            if (typeof value !== 'boolean' && !['0', '1', 'true', 'false'].includes(String(value))) {
                return 'Debe ser verdadero o falso';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                return 'Debe ser un email válido';
            }
            break;
        case 'url':
            try {
                new URL(value);
            } catch {
                return 'Debe ser una URL válida';
            }
            break;
        case 'date':
            // Si el valor está vacío, no validar (ya se validó required antes)
            if (value === null || value === undefined || value === '') {
                return null;
            }
            if (isNaN(Date.parse(value))) {
                return 'Debe ser una fecha válida';
            }
            break;
        default:
            return null;
    }
    return null;
};

/**
 * Valida todos los campos de un formulario
 * @param {Object} formData - Datos del formulario
 * @param {Object} rules - Reglas de validación
 * @returns {Object} Objeto con errores por campo
 */
export const validateForm = (formData, rules) => {
    const errors = {};
    
    Object.keys(rules).forEach(fieldName => {
        const error = validateField(fieldName, formData[fieldName], rules, formData);
        if (error) {
            errors[fieldName] = error;
        }
    });

    return errors;
};


