const prisma = require('../db/prisma');

class test_model {
  static validate(data) {
    const errors = [];

    if (!data.name || data.name.trim() === '') {
      errors.push('Name is required');
    }

    if (!data.rollNo || data.rollNo.trim() === '') {
      errors.push('Roll number is required');
    }

    return errors;
  }

  static async isRollNoExists(rollNo, excludeId = null) {
    const test = await prisma.test.findUnique({
      where: { rollNo }
    });

    if (test && test.id !== excludeId) {
      return true;
    }

    return false;
  }
}

module.exports = test_model;
