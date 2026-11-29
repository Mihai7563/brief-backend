import { getUserDataFromToken } from './auth/_utils.js';
import pool from '../db.js';
import express from 'express';
import { checkExistingBriefId } from '../middlewares/briefs.js';
import { isOwner, checkExistingApplicationId, canApplyToBrief, checkUniqueApplication } from '../middlewares/applications.js';

const router = express.Router();

router.get('/:id', checkExistingApplicationId, async (req, res) => {
    try {
        const applicationId = req.params.id;
        const [rows] = await pool.query('SELECT * FROM applications WHERE id = ?', [applicationId]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Application not found' });
        }
        res.json(rows[0]);
    }
    catch (error) {
        console.error('Error fetching application:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
})


router.get('/', checkExistingBriefId(req => Number(req.query.briefId)), async (req, res) => {
    try {
        const briefId = Number(req.query.briefId);
        const [rows] = await pool.query('SELECT * FROM applications WHERE brief_id = ?', [briefId]);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


router.post('/', checkExistingBriefId(req => Number(req.body.briefId)), canApplyToBrief, checkUniqueApplication, async (req, res) => {
    try {
        const userData = getUserDataFromToken(req);
        const { briefId, demo = null } = req.body;

        const [rows] = await pool.query(`INSERT INTO applications (user_id, brief_id, demo) VALUES (?, ?, ?)`, [userData.id, briefId, demo]);
        res.status(201).json({ id: rows.insertId, user_id: userData.id, brief_id: briefId });
    } catch (error) {
        console.error('Error applying to brief:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// DELETE - Delete method should not be used for deleting applications, as it can lead to data loss.
// Instead, consider implementing a "withdraw" feature that marks the application as withdrawn without removing it from the database.
// This approach preserves historical data and allows for better tracking of user actions.

// TODO: PUT Method - Uploading application files should be a separate module

// router.put('/:id', checkExistingApplicationId, isOwner, async (req, res) => {
//     try {
//         const demo = req.body?.demo ?? null;
//         const applicationId = req.params.id;

//         const [rows] = await pool.query(`UPDATE applications SET demo = ? WHERE id = ?`, [demo, applicationId]);
//         if (rows.affectedRows === 0) {
//             return res.status(404).json({ error: 'Application not found' });
//         }
//         res.status(200).json({ id: applicationId, demo });
//     } catch (error) {
//         console.error('Error updating application:', error);
//         res.status(500).json({ error: 'Internal server error' });
//     }
// });


export default router;