const prisma = require('../db/prisma');
const test_model = require('../model/test.model');

class test_controller {
  static async createtest(req, res) {
    try {
      const { name, rollNo } = req.body;
      const errors = test_model.validate({ name, rollNo });
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors
        });
      }

      const exists = await test_model.isRollNoExists(rollNo);
      if (exists) {
        return res.status(409).json({
          success: false,
          message: 'Roll number already exists'
        });
      }

      const test = await prisma.test.create({
        data: {
          name: name.trim(),
          rollNo: rollNo.trim()
        }
      });

      return res.status(201).json({
        success: true,
        message: 'Test created successfully',
        data: test
      });
    } catch (error) {
      console.error('Error creating test:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  static async getAlltests(req, res) {
    try {
      const { page = 1, limit = 10, search = '' } = req.query;
      const skip = (parseInt(page) - 1) * parseInt(limit);

      const where = search
        ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { rollNo: { contains: search, mode: 'insensitive' } }
            ]
          }
        : {};

      const [tests, total] = await Promise.all([
        prisma.test.findMany({
          where,
          skip,
          take: parseInt(limit),
          orderBy: { createdAt: 'desc' }
        }),
        prisma.test.count({ where })
      ]);

      return res.status(200).json({
        success: true,
        data: tests,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(total / parseInt(limit))
        }
      });
    } catch (error) {
      console.error('Error fetching tests:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  static async gettestById(req, res) {
    try {
      const { id } = req.params;

      const test = await prisma.test.findUnique({
        where: { id: parseInt(id) }
      });

      if (!test) {
        return res.status(404).json({
          success: false,
          message: 'Test not found'
        });
      }

      return res.status(200).json({
        success: true,
        data: test
      });
    } catch (error) {
      console.error('Error fetching test:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  static async updatetest(req, res) {
    try {
      const { id } = req.params;
      const { name, rollNo } = req.body;
      const existingTest = await prisma.test.findUnique({
        where: { id: parseInt(id) }
      });

      if (!existingTest) {
        return res.status(404).json({
          success: false,
          message: 'Test not found'
        });
      }

      const errors = test_model.validate({ name, rollNo });
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors
        });
      }

      const rollNoExists = await test_model.isRollNoExists(rollNo, parseInt(id));
      if (rollNoExists) {
        return res.status(409).json({
          success: false,
          message: 'Roll number already exists'
        });
      }

      const test = await prisma.test.update({
        where: { id: parseInt(id) },
        data: {
          name: name.trim(),
          rollNo: rollNo.trim()
        }
      });

      return res.status(200).json({
        success: true,
        message: 'Test updated successfully',
        data: test
      });
    } catch (error) {
      console.error('Error updating test:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  static async deletetest(req, res) {
    try {
      const { id } = req.params;
      const existingTest = await prisma.test.findUnique({
        where: { id: parseInt(id) }
      });

      if (!existingTest) {
        return res.status(404).json({
          success: false,
          message: 'Test not found'
        });
      }

      await prisma.test.delete({
        where: { id: parseInt(id) }
      });

      return res.status(200).json({
        success: true,
        message: 'Test deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting test:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }
}

module.exports = test_controller;
