const Role = require('../models/role.model.js');

const postRole = async (req, res) => {
    try {
        // Check if req.body exists and is not empty
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Request body is missing or empty. Make sure to send JSON data and check if body-parser middleware is configured.'
            });
        }

        // Destructure with default values to prevent undefined errors
        const { role_name = null } = req.body;

        // Validate required fields
        const requiredFields = { role_name };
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

        // Create new role
        const newRole = new Role({ role_name });
        await newRole.save();

        res.status(201).json({
            success: true,
            message: 'Role created successfully',
            data: newRole
        });
    } catch (error) {
        console.error('Error creating role:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

const getRole = async (req, res) => {
    try {
        const roles = await Role.find({ deleted_at: null }).select('-deleted_at'); // exclude field deleted_at
        res.status(200).json({
            success: true,
            data: roles
        });
    } catch (error) {
        console.error('Error fetching roles:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}


const getRoleById = async (req, res) => {
    try {
        const { id } = req.params;
        const role = await Role.findById(id);

        if (!role || role.deleted_at) {
            return res.status(404).json({
                success: false,
                message: 'Role not found'
            });
        }

        res.status(200).json({
            success: true,
            data: role
        });
    } catch (error) {
        console.error('Error fetching role by ID:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

const updateRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role_name } = req.body;

        if (!role_name) {
            return res.status(400).json({
                success: false,
                message: 'Role name is required'
            });
        }

        const updatedRole = await Role.findByIdAndUpdate(id, { role_name }, { new: true });

        if (!updatedRole) {
            return res.status(404).json({
                success: false,
                message: 'Role not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Role updated successfully',
            data: updatedRole
        });
    } catch (error) {
        console.error('Error updating role:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}
const deleteRole = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedRole = await Role.findByIdAndUpdate(id);


        if (!deletedRole) {
            return res.status(404).json({
                success: false,
                message: 'Role not found'
            });
        }
        // Set deleted_at to current date
        deletedRole.deleted_at = new Date();
        await deletedRole.save();

        res.status(200).json({
            success: true,
            message: 'Role deleted successfully',
            data: deletedRole
        });
    } catch (error) {
        console.error('Error deleting role:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}
module.exports = { postRole, getRole, getRoleById, updateRole, deleteRole };