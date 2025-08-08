const pool = require('../config/db');

exports.addSchool = async (name, address, latitude, longitude) => {
    const result = await pool.query(
        'INSERT INTO schools (name, address, latitude, longitude) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, address, latitude, longitude]
    );
    return result.rows[0];
};

exports.listSchools = async (latitude, longitude) => {
    const result = await pool.query(
        'SELECT *, ( 6371 * acos( cos( radians($1) ) * cos( radians(latitude) ) * cos( radians(longitude) - radians($2) ) + sin( radians($1) ) * sin( radians(latitude) ) ) ) AS distance FROM schools ORDER BY distance',
        [latitude, longitude]
    );
    return result.rows;
};
