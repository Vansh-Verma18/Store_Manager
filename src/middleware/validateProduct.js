const allowedStatuses = ['Available', 'Out of Stock'];
const allowedProductTypes = ['Perishable', 'Non-Perishable'];

const requiredFields = [
  'productName',
  'productCode',
  'category',
  'supplierName',
  'quantityInStock',
  'reorderLevel',
  'unitPrice',
  'manufactureDate',
  'productType',
];

const createValidationError = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
};

const validateProductPayload = (req, _res, next) => {
  try {
    for (const field of requiredFields) {
      if (req.body[field] === undefined || req.body[field] === null || req.body[field] === '') {
        throw createValidationError(`${field} is required`);
      }
    }

    if (typeof req.body.productName !== 'string') {
      throw createValidationError('productName must be a string');
    }

    if (typeof req.body.productCode !== 'string') {
      throw createValidationError('productCode must be a string');
    }

    if (typeof req.body.category !== 'string') {
      throw createValidationError('category must be a string');
    }

    if (typeof req.body.supplierName !== 'string') {
      throw createValidationError('supplierName must be a string');
    }

    if (typeof req.body.quantityInStock !== 'number' || req.body.quantityInStock < 0) {
      throw createValidationError('quantityInStock must be a non-negative number');
    }

    if (typeof req.body.reorderLevel !== 'number' || req.body.reorderLevel <= 0) {
      throw createValidationError('reorderLevel must be greater than 0');
    }

    if (typeof req.body.unitPrice !== 'number' || req.body.unitPrice <= 0) {
      throw createValidationError('unitPrice must be a positive number');
    }

    if (Number.isNaN(Date.parse(req.body.manufactureDate))) {
      throw createValidationError('manufactureDate must be a valid date');
    }

    if (!allowedProductTypes.includes(req.body.productType)) {
      throw createValidationError('productType must be Perishable or Non-Perishable');
    }

    if (req.body.status && !allowedStatuses.includes(req.body.status)) {
      throw createValidationError('status must be Available or Out of Stock');
    }

    next();
  } catch (error) {
    next(error);
  }
};

const validateProductUpdatePayload = (req, _res, next) => {
  try {
    const allowedFields = [
      'productName',
      'productCode',
      'category',
      'supplierName',
      'quantityInStock',
      'reorderLevel',
      'unitPrice',
      'manufactureDate',
      'productType',
      'status',
    ];

    const requestFields = Object.keys(req.body);

    if (requestFields.length === 0) {
      throw createValidationError('At least one field is required for update');
    }

    for (const field of requestFields) {
      if (!allowedFields.includes(field)) {
        throw createValidationError(`Unexpected field: ${field}`);
      }
    }

    if (
      req.body.quantityInStock !== undefined &&
      (typeof req.body.quantityInStock !== 'number' || req.body.quantityInStock < 0)
    ) {
      throw createValidationError('quantityInStock must be a non-negative number');
    }

    if (
      req.body.reorderLevel !== undefined &&
      (typeof req.body.reorderLevel !== 'number' || req.body.reorderLevel <= 0)
    ) {
      throw createValidationError('reorderLevel must be greater than 0');
    }

    if (
      req.body.unitPrice !== undefined &&
      (typeof req.body.unitPrice !== 'number' || req.body.unitPrice <= 0)
    ) {
      throw createValidationError('unitPrice must be a positive number');
    }

    if (req.body.manufactureDate !== undefined && Number.isNaN(Date.parse(req.body.manufactureDate))) {
      throw createValidationError('manufactureDate must be a valid date');
    }

    if (req.body.productType !== undefined && !allowedProductTypes.includes(req.body.productType)) {
      throw createValidationError('productType must be Perishable or Non-Perishable');
    }

    if (req.body.status !== undefined && !allowedStatuses.includes(req.body.status)) {
      throw createValidationError('status must be Available or Out of Stock');
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  validateProductPayload,
  validateProductUpdatePayload,
};