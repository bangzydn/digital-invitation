 const Template = require('../models/template.model.js');

const postTemplate = async (req, res) => {
    // Validate request body
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Request body is missing or empty. Make sure to send JSON data and check if body-parser middleware is configured.'
        });
    }
    // Destructure with default values to prevent undefined errors
    const {
        name = null,
        image = null
    } = req.body;
    // Validate required fields
    const requiredFields = { name, image };
    const missingFields = Object.entries(requiredFields)
        .filter(([key, value]) => !value)
        .map(([key]) => key);
    if (missingFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Missing required fields',
            missingFields: missingFields
        });
    }
    try {
        const template = new Template(req.body);
        await template.save();
        res.status(201).json({
            success: true,
            message: 'Template created successfully',
            data: template
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}
const getTemplates = async (req, res) => {
    try {
        const templates = await Template.find({ deleted_at: null }).select('name image createdAt updatedAt');
        res.status(200).json({
            success: true,
            message: 'Templates retrieved successfully',
            data: templates
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

const getSingleTemplate = async (req, res) => {
    const { id } = req.params;
    try {
        const template = await Template.findOne({ _id: id, deleted_at: null }).select('name image createdAt updatedAt');
        if (!template) {
            return res.status(404).json({
                success: false,
                message: 'Template not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Template retrieved successfully',
            data: template
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

const updateTemplate = async (req, res) => {
    const { id } = req.params;
    // Validate request body
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'Request body is missing or empty'
        });
    }
    try {
        const template = await Template.findOneAndUpdate({ _id: id, deleted_at: null }, req.body, { new: true });
        if (!template) {
            return res.status(404).json({
                success: false,
                message: 'Template not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Template updated successfully',
            data: template
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

const deleteTemplate = async (req, res) => {
    const { id } = req.params;
    try {
        const template = await Template.findOneAndUpdate({ _id: id, deleted_at: null }, { deleted_at: new Date() }, { new: true });
        if (!template) {
            return res.status(404).json({
                success: false,
                message: 'Template not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Template deleted successfully',
            data: template
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

module.exports = {
    postTemplate,
    getTemplates,
    getSingleTemplate,
    updateTemplate,
    deleteTemplate
};