const pool = require("../config/db.js");
const schedulingService = require("../services/schedulingService");

exports.uploadContent = async (req, res) => {
  try {
    const { title, subject, description, start_time, end_time } = req.body;

    const file_url = req.file ? req.file.path : null;

    const result = await pool.query(
      `INSERT INTO content 
       (title, subject, description, file_url, uploaded_by, start_time, end_time)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        title,
        subject,
        description,
        file_url,
        req.user.id, 
        start_time,
        end_time,
      ]
    );

    res.json({
      message: "Content uploaded",
      content: result.rows[0],
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.approveContent = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE content
       SET status = 'approved',
           approved_by = $1,
           approved_at = NOW()
       WHERE id = $2
       RETURNING *`,
      [req.user.id, id]
    );

    res.json({
      message: "Content approved",
      content: result.rows[0],
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.rejectContent = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const result = await pool.query(
      `UPDATE content
       SET status = 'rejected',
           rejection_reason = $1
       WHERE id = $2
       RETURNING *`,
      [reason, id]
    );

    res.json({
      message: "Content rejected",
      content: result.rows[0],
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getLiveContent = async (req, res) => {

      if (contents.length === 0) {
            return res.json({ message: "No content available" });
      }

      if (!teacherId) {
            return res.json({ message: "No content available" });
      }
      try {
      const { teacherId } = req.params;

      const result = await pool.query(
            `SELECT * FROM content
            WHERE uploaded_by = $1
            AND status = 'approved'
            AND start_time <= NOW()
            AND end_time >= NOW()
            ORDER BY id`,
            [teacherId]
      );

      const contents = result.rows;

      if (contents.length === 0) {
            return res.json({ message: "No content available" });
      }

      const activeContent = schedulingService.getActiveContent(contents);

      if (!activeContent) {
            return res.json({ message: "No content available" });
      }

      res.json({
            message: "Active content",
            content: activeContent,
      });

      } catch (err) {
            res.status(500).json({ error: err.message });
      }
};