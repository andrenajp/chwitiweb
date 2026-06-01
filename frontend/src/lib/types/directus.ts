export interface NewsItem {
  id: number;
  titre: string;
  slug: string;
  contenu: string;
  image: string;
  date_publication: string;
  auteur: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  meta_description: string;
}

export interface EventItem {
  id: number;
  titre: string;
  slug: string;
  description: string;
  date_debut: string;
  date_fin: string;
  lieu: string;
  ville: string;
  pays: string;
  image: string;
  url_billetterie: string;
  status: 'draft' | 'published';
}

export interface Emission {
  id: number;
  titre: string;
  slug: string;
  description: string;
  jour_semaine: string;
  heure_debut: string;
  heure_fin: string;
  image: string;
  animateurs: Equipe[];
  replay_url: string;
  status: 'draft' | 'published';
}

export interface Equipe {
  id: number;
  nom: string;
  slug: string;
  role: string;
  bio: string;
  photo: string;
  reseaux_sociaux: Record<string, string>;
  status: string;
  sort: number;
}

export interface Artiste {
  id: number;
  nom: string;
  slug: string;
  bio: string;
  photo: string;
  genre: string;
  pays: string;
  reseaux_sociaux: Record<string, string>;
  status: string;
}

export interface Musique {
  id: number;
  titre: string;
  artiste: number | Artiste;
  album: string;
  pochette: string;
  fichier_audio: string;
  duree: number;
  genre: string;
  position_classement: number | null;
  status: string;
}

export interface Podcast {
  id: number;
  titre: string;
  slug: string;
  emission: number | Emission;
  description: string;
  fichier_audio: string;
  duree: number;
  image: string;
  date_publication: string;
  status: string;
}

export interface Video {
  id: number;
  titre: string;
  slug: string;
  description: string;
  url_video: string;
  image_miniature: string;
  date_publication: string;
  status: string;
}

export interface PhotoAlbum {
  id: number;
  titre: string;
  slug: string;
  description: string;
  couverture: string;
  date: string;
  status: string;
}

export interface Photo {
  id: number;
  titre: string;
  album: number | PhotoAlbum;
  image: string;
  legende: string;
  date: string;
  sort: number;
}

export interface Dedication {
  id: number;
  nom: string;
  message: string;
  morceau_demande: string;
  status: 'pending' | 'approved' | 'rejected';
  date_created: string;
  utilisateur: number | null;
}

export interface SliderAccueil {
  id: number;
  image: string;
  url: string;
  titre: string;
  ordre: number;
  actif: boolean;
}

export interface Livefeed {
  id: number;
  plateforme: string;
  url: string;
  titre: string;
  icone: string;
  ordre: number;
  actif: boolean;
}

export interface JeuConcours {
  id: number;
  titre: string;
  slug: string;
  description: string;
  regles: string;
  date_debut: string;
  date_fin: string;
  image: string;
  prix: string;
  status: string;
}

export interface MessageContact {
  id: number;
  nom: string;
  email: string;
  sujet: string;
  message: string;
  date_created: string;
  lu: boolean;
}

export interface DirectusFile {
  id: string;
  type: string;
  title: string;
  width: number;
  height: number;
}