import { useState, useCallback, useMemo } from 'react';
import { validateField as validateFieldUtil, validateForm } from '../constants/validationRules';

/**
 * Hook personalizado para validación de formularios
 * Proporciona validación en tiempo real y validación completa
 * 
 * @param {Object} initialData - Datos iniciales del formulario
 * @param {Object} validationRules - Reglas de validación
 * @param {Object} options - Opciones de configuración
 * @returns {Object} Objeto con estado y funciones de validación
 */
export const useFormValidation = (initialData = {}, validationRules = {}, options = {}) => {
    const {
        validateOnChange = false,  // Validar mientras el usuario escribe
        validateOnBlur = true,     // Validar cuando el usuario sale del campo
        validateOnSubmit = true    // Validar al enviar
    } = options;

    const [formData, setFormData] = useState(initialData);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    /**
     * Valida un campo individual
     */
    const validateField = useCallback((fieldName, value, allFormData = formData) => {
        return validateFieldUtil(fieldName, value, validationRules, allFormData);
    }, [validationRules, formData]);

    /**
     * Valida todos los campos del formulario
     * @returns {Object} Objeto con isValid (boolean) y errors (Object)
     */
    const validateAll = useCallback(() => {
        const newErrors = validateForm(formData, validationRules);
        setErrors(newErrors);
        return {
            isValid: Object.keys(newErrors).length === 0,
            errors: newErrors
        };
    }, [formData, validationRules]);

    /**
     * Maneja el cambio de un campo
     */
    const handleChange = useCallback((e) => {
        const { name, value, type, checked } = e.target;
        const finalValue = type === 'checkbox' ? checked : value;

        // Actualizar el valor del campo
        setFormData(prev => ({
            ...prev,
            [name]: finalValue
        }));

        // Limpiar error del campo cuando el usuario empieza a escribir
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }

        // Validar en tiempo real si está habilitado
        if (validateOnChange && touched[name]) {
            const error = validateField(name, finalValue, { ...formData, [name]: finalValue });
            if (error) {
                setErrors(prev => ({
                    ...prev,
                    [name]: error
                }));
            }
        }
    }, [errors, touched, validateOnChange, validateField, formData]);

    /**
     * Maneja el blur (cuando el usuario sale del campo)
     */
    const handleBlur = useCallback((e) => {
        const { name, value } = e.target;

        // Marcar el campo como "touched"
        setTouched(prev => ({
            ...prev,
            [name]: true
        }));

        // Validar si está habilitado
        if (validateOnBlur) {
            const error = validateField(name, value, formData);
            if (error) {
                setErrors(prev => ({
                    ...prev,
                    [name]: error
                }));
            } else {
                // Limpiar error si es válido
                setErrors(prev => {
                    const newErrors = { ...prev };
                    delete newErrors[name];
                    return newErrors;
                });
            }
        }
    }, [validateOnBlur, validateField, formData]);

    /**
     * Maneja el envío del formulario
     */
    const handleSubmit = useCallback(async (onSubmit) => {
        return async (e) => {
            e?.preventDefault();

            // Marcar todos los campos como touched
            const allTouched = {};
            Object.keys(formData).forEach(key => {
                allTouched[key] = true;
            });
            setTouched(allTouched);

            // Validar todos los campos
            if (validateOnSubmit) {
                const isValid = validateAll();
                if (!isValid) {
                    return false;
                }
            }

            setIsSubmitting(true);
            try {
                await onSubmit(formData);
            } catch (error) {
                // Manejar errores del servidor
                if (error.response?.data?.errors) {
                    setErrors(error.response.data.errors);
                }
                throw error;
            } finally {
                setIsSubmitting(false);
            }
        };
    }, [formData, validateOnSubmit, validateAll]);

    /**
     * Limpia todos los errores
     */
    const clearErrors = useCallback(() => {
        setErrors({});
        setTouched({});
    }, []);

    /**
     * Resetea el formulario
     */
    const resetForm = useCallback((newInitialData = initialData) => {
        setFormData(newInitialData);
        setErrors({});
        setTouched({});
        setIsSubmitting(false);
    }, [initialData]);

    /**
     * Establece un error manualmente
     */
    const setError = useCallback((fieldName, errorMessage) => {
        setErrors(prev => ({
            ...prev,
            [fieldName]: errorMessage
        }));
    }, []);

    /**
     * Establece múltiples errores
     */
    const setErrorsMultiple = useCallback((newErrors) => {
        setErrors(prev => ({
            ...prev,
            ...newErrors
        }));
    }, []);

    /**
     * Verifica si el formulario es válido
     */
    const isValid = useMemo(() => {
        return Object.keys(errors).length === 0;
    }, [errors]);

    /**
     * Verifica si un campo específico tiene error
     */
    const hasError = useCallback((fieldName) => {
        return !!errors[fieldName];
    }, [errors]);

    /**
     * Obtiene el mensaje de error de un campo
     */
    const getError = useCallback((fieldName) => {
        return errors[fieldName] || null;
    }, [errors]);

    /**
     * Verifica si un campo ha sido "touched"
     */
    const isTouched = useCallback((fieldName) => {
        return !!touched[fieldName];
    }, [touched]);

    /**
     * Verifica si un campo debe mostrar error (touched y tiene error)
     */
    const shouldShowError = useCallback((fieldName) => {
        return touched[fieldName] && errors[fieldName];
    }, [touched, errors]);

    return {
        // Estado
        formData,
        errors,
        touched,
        isSubmitting,
        isValid,

        // Funciones de manejo
        handleChange,
        handleBlur,
        handleSubmit,
        setFormData,
        setError,
        setErrorsMultiple,
        clearErrors,
        resetForm,
        validateAll,
        validateField,

        // Funciones de consulta
        hasError,
        getError,
        isTouched,
        shouldShowError
    };
};

export default useFormValidation;

