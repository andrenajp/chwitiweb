// Directus Collection Setup Script
// Run: node directus/setup-collections.js
// Make sure Directus is running and accessible

const DIRECTUS_URL = process.env.DIRECTUS_URL || 'http://localhost:8055';
const ADMIN_EMAIL = process.env.DIRECTUS_ADMIN_EMAIL || 'admin@chwitiweb.com';
const ADMIN_PASSWORD = process.env.DIRECTUS_ADMIN_PASSWORD || 'ChangeMe1234!';

async function main() {
  console.log('Authenticating...');
  const authRes = await fetch(`${DIRECTUS_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });

  if (!authRes.ok) {
    console.error('Authentication failed. Make sure Directus is running and admin credentials are correct.');
    process.exit(1);
  }

  const { data: { access_token } } = await authRes.json();
  console.log('Authenticated successfully');

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${access_token}`,
  };

  async function createCollection(name, fields) {
    const checkRes = await fetch(`${DIRECTUS_URL}/collections/${name}`, { headers });
    if (checkRes.ok) {
      console.log(`Collection "${name}" already exists, skipping`);
      return;
    }

    const createRes = await fetch(`${DIRECTUS_URL}/collections`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ collection: name, meta: { icon: 'box', display_template: null } }),
    });

    if (!createRes.ok) {
      const err = await createRes.text();
      console.error(`Failed to create collection "${name}": ${err}`);
      return;
    }
    console.log(`Created collection: ${name}`);

    for (const field of fields) {
      const fieldRes = await fetch(`${DIRECTUS_URL}/fields/${name}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(field),
      });
      if (!fieldRes.ok) {
        const err = await fieldRes.text();
        console.error(`  Failed to create field "${field.field}" in "${name}": ${err}`);
      } else {
        console.log(`  Created field: ${field.field}`);
      }
    }
  }

  const STRING_FIELD = (name, required = false) => ({
    field: name, type: 'string',
    meta: { interface: 'input', required, special: name === 'slug' ? ['slug'] : undefined },
    schema: { is_nullable: !required, unique: name === 'slug' || undefined },
  });

  const TEXT_FIELD = (name) => ({
    field: name, type: 'text',
    meta: { interface: 'input-rich-text-html' },
    schema: { is_nullable: true },
  });

  const FILE_FIELD = (name) => ({
    field: name, type: 'uuid',
    meta: { interface: 'file-image', special: ['file'] },
    schema: { is_nullable: true },
  });

  const DATETIME_FIELD = (name, required = false) => ({
    field: name, type: 'datetime',
    meta: { interface: 'datetime', required },
    schema: { is_nullable: !required },
  });

  const INTEGER_FIELD = (name, defaultVal = null) => ({
    field: name, type: 'integer',
    meta: { interface: 'numeric' },
    schema: { default_value: defaultVal, is_nullable: defaultVal === null },
  });

  const BOOLEAN_FIELD = (name, defaultVal = true) => ({
    field: name, type: 'boolean',
    meta: { interface: 'toggle' },
    schema: { default_value: defaultVal, is_nullable: false },
  });

  const JSON_FIELD = (name) => ({
    field: name, type: 'json',
    meta: { interface: 'input-code' },
    schema: { is_nullable: true },
  });

  const STATUS_FIELD = (choices) => ({
    field: 'status', type: 'string',
    meta: { interface: 'select-dropdown', options: { choices: choices.map(c => ({ text: c.label, value: c.value })) } },
    schema: { default_value: choices[0]?.value || 'draft', is_nullable: false },
  });

  await createCollection('news', [
    STRING_FIELD('titre', true), STRING_FIELD('slug'), TEXT_FIELD('contenu'),
    FILE_FIELD('image'), DATETIME_FIELD('date_publication', true),
    { field: 'auteur', type: 'uuid', meta: { interface: 'select-dropdown-m2o', special: ['m2o'] }, schema: { is_nullable: true } },
    JSON_FIELD('tags'), STATUS_FIELD([{ label: 'Draft', value: 'draft' }, { label: 'Published', value: 'published' }, { label: 'Archived', value: 'archived' }]),
    STRING_FIELD('meta_description'), { field: 'date_created', type: 'datetime', meta: { special: ['date-created'], interface: 'datetime', readonly: true }, schema: { is_nullable: true } },
    { field: 'date_updated', type: 'datetime', meta: { special: ['date-updated'], interface: 'datetime', readonly: true }, schema: { is_nullable: true } },
  ]);

  await createCollection('events', [
    STRING_FIELD('titre', true), STRING_FIELD('slug'), TEXT_FIELD('description'),
    DATETIME_FIELD('date_debut', true), DATETIME_FIELD('date_fin'),
    STRING_FIELD('lieu'), STRING_FIELD('ville'), STRING_FIELD('pays'),
    FILE_FIELD('image'), STRING_FIELD('url_billetterie'),
    STATUS_FIELD([{ label: 'Draft', value: 'draft' }, { label: 'Published', value: 'published' }]),
    { field: 'date_created', type: 'datetime', meta: { special: ['date-created'], interface: 'datetime', readonly: true }, schema: { is_nullable: true } },
  ]);

  await createCollection('emissions', [
    STRING_FIELD('titre', true), STRING_FIELD('slug'), TEXT_FIELD('description'),
    { field: 'jour_semaine', type: 'string', meta: { interface: 'select-dropdown', options: { choices: [{ text: 'Lundi', value: 'lundi' }, { text: 'Mardi', value: 'mardi' }, { text: 'Mercredi', value: 'mercredi' }, { text: 'Jeudi', value: 'jeudi' }, { text: 'Vendredi', value: 'vendredi' }, { text: 'Samedi', value: 'samedi' }, { text: 'Dimanche', value: 'dimanche' }] } }, schema: { is_nullable: true } },
    STRING_FIELD('heure_debut'), STRING_FIELD('heure_fin'),
    FILE_FIELD('image'), STRING_FIELD('replay_url'),
    STATUS_FIELD([{ label: 'Draft', value: 'draft' }, { label: 'Published', value: 'published' }]),
    { field: 'date_created', type: 'datetime', meta: { special: ['date-created'], interface: 'datetime', readonly: true }, schema: { is_nullable: true } },
  ]);

  await createCollection('equipes', [
    STRING_FIELD('nom', true), STRING_FIELD('slug'), STRING_FIELD('role'),
    TEXT_FIELD('bio'), FILE_FIELD('photo'), JSON_FIELD('reseaux_sociaux'),
    STATUS_FIELD([{ label: 'Published', value: 'published' }, { label: 'Draft', value: 'draft' }]),
    INTEGER_FIELD('sort', 0),
  ]);

  await createCollection('artistes', [
    STRING_FIELD('nom', true), STRING_FIELD('slug'), TEXT_FIELD('bio'),
    FILE_FIELD('photo'), STRING_FIELD('genre'), STRING_FIELD('pays'),
    JSON_FIELD('reseaux_sociaux'),
    STATUS_FIELD([{ label: 'Published', value: 'published' }, { label: 'Draft', value: 'draft' }]),
    { field: 'date_created', type: 'datetime', meta: { special: ['date-created'], interface: 'datetime', readonly: true }, schema: { is_nullable: true } },
  ]);

  await createCollection('musiques', [
    STRING_FIELD('titre', true),
    { field: 'artiste', type: 'integer', meta: { interface: 'select-dropdown-m2o', special: ['m2o'] }, schema: { is_nullable: true } },
    STRING_FIELD('album'), FILE_FIELD('pochette'), FILE_FIELD('fichier_audio'),
    INTEGER_FIELD('duree'), STRING_FIELD('genre'), INTEGER_FIELD('position_classement'),
    STATUS_FIELD([{ label: 'Published', value: 'published' }, { label: 'Draft', value: 'draft' }]),
  ]);

  await createCollection('dedicaces', [
    STRING_FIELD('nom', true),
    { field: 'message', type: 'text', meta: { interface: 'input-textarea', required: true }, schema: { is_nullable: false } },
    STRING_FIELD('morceau_demande'),
    STATUS_FIELD([{ label: 'En attente', value: 'pending' }, { label: 'Approuvé', value: 'approved' }, { label: 'Rejeté', value: 'rejected' }]),
    { field: 'date_created', type: 'datetime', meta: { special: ['date-created'], interface: 'datetime', readonly: true }, schema: { is_nullable: true } },
  ]);

  await createCollection('slides_accueil', [
    FILE_FIELD('image'), STRING_FIELD('url'), STRING_FIELD('titre'),
    INTEGER_FIELD('ordre', 0), BOOLEAN_FIELD('actif', true),
  ]);

  await createCollection('messages_contact', [
    STRING_FIELD('nom', true), { field: 'email', type: 'string', meta: { interface: 'input-email', required: true }, schema: { is_nullable: false } },
    STRING_FIELD('sujet'),
    { field: 'message', type: 'text', meta: { interface: 'input-textarea', required: true }, schema: { is_nullable: false } },
    { field: 'date_created', type: 'datetime', meta: { special: ['date-created'], interface: 'datetime', readonly: true }, schema: { is_nullable: true } },
    BOOLEAN_FIELD('lu', false),
  ]);

  await createCollection('livefeeds', [
    STRING_FIELD('plateforme'), STRING_FIELD('url'), STRING_FIELD('titre'),
    STRING_FIELD('icone'), INTEGER_FIELD('ordre', 0), BOOLEAN_FIELD('actif', true),
  ]);

  await createCollection('photos', [
    STRING_FIELD('titre'), FILE_FIELD('image'), STRING_FIELD('legende'),
    { field: 'date', type: 'datetime', meta: { interface: 'datetime' }, schema: { is_nullable: true } },
    INTEGER_FIELD('sort', 0),
    { field: 'album', type: 'integer', meta: { interface: 'select-dropdown-m2o', special: ['m2o'] }, schema: { is_nullable: true } },
  ]);

  await createCollection('photo_albums', [
    STRING_FIELD('titre', true), STRING_FIELD('slug'), TEXT_FIELD('description'),
    FILE_FIELD('couverture'),
    { field: 'date', type: 'datetime', meta: { interface: 'datetime' }, schema: { is_nullable: true } },
    STATUS_FIELD([{ label: 'Published', value: 'published' }, { label: 'Draft', value: 'draft' }]),
  ]);

  await createCollection('videos', [
    STRING_FIELD('titre', true), STRING_FIELD('slug'), TEXT_FIELD('description'),
    STRING_FIELD('url_video'), FILE_FIELD('image_miniature'),
    { field: 'date_publication', type: 'datetime', meta: { interface: 'datetime' }, schema: { is_nullable: true } },
    STATUS_FIELD([{ label: 'Published', value: 'published' }, { label: 'Draft', value: 'draft' }]),
  ]);

  await createCollection('podcasts', [
    STRING_FIELD('titre', true), STRING_FIELD('slug'),
    { field: 'emission', type: 'integer', meta: { interface: 'select-dropdown-m2o', special: ['m2o'] }, schema: { is_nullable: true } },
    TEXT_FIELD('description'), FILE_FIELD('fichier_audio'), INTEGER_FIELD('duree'),
    FILE_FIELD('image'),
    { field: 'date_publication', type: 'datetime', meta: { interface: 'datetime' }, schema: { is_nullable: true } },
    STATUS_FIELD([{ label: 'Published', value: 'published' }, { label: 'Draft', value: 'draft' }]),
  ]);

  await createCollection('jeux_concours', [
    STRING_FIELD('titre', true), STRING_FIELD('slug'), TEXT_FIELD('description'),
    TEXT_FIELD('regles'),
    { field: 'date_debut', type: 'datetime', meta: { interface: 'datetime' }, schema: { is_nullable: true } },
    { field: 'date_fin', type: 'datetime', meta: { interface: 'datetime' }, schema: { is_nullable: true } },
    FILE_FIELD('image'), STRING_FIELD('prix'),
    STATUS_FIELD([{ label: 'Published', value: 'published' }, { label: 'Draft', value: 'draft' }]),
  ]);

  await createCollection('pages', [
    STRING_FIELD('titre', true), STRING_FIELD('slug'), TEXT_FIELD('contenu'),
    STRING_FIELD('meta_description'),
    STATUS_FIELD([{ label: 'Published', value: 'published' }, { label: 'Draft', value: 'draft' }]),
  ]);

  console.log('\nAll collections created! You can now add content via the Directus admin panel.');
}

main().catch(console.error);