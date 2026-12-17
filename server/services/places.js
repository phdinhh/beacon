/**
 * Every query Beacon runs against the places table.
 *
 * The REST route and the Ask Beacon tools both use this file, so there is one
 * copy of each query. It only contains SELECTs: nothing here can change data.
 *
 * @param {{ query: Function }} db - The pg pool (tests can pass a substitute).
 */
export function createPlacesService(db) {
    return {
        async listPlaces() {
            const result = await db.query("SELECT * FROM places ORDER BY id");
            return result.rows;
        },

        // @> means "contains": a place must have every requested tag,
        // which matches how the tag filter behaves in the React app
        async findPlacesByTags(tags) {
            const result = await db.query(
                "SELECT * FROM places WHERE tags @> $1::text[] ORDER BY id",
                [tags]
            );
            return result.rows;
        },

        async getPlaceById(id) {
            const result = await db.query("SELECT * FROM places WHERE id = $1", [id]);
            return result.rows[0] ?? null;
        },

        async listTags() {
            const result = await db.query(
                "SELECT DISTINCT unnest(tags) AS tag FROM places ORDER BY tag"
            );
            return result.rows.map((row) => row.tag);
        },
    };
}
