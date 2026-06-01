-- Seed: Articles d'actualité pour Chwitiweb
-- Usage: psql -h localhost -U chwitiweb -d chwitiweb -f seed-news.sql
-- Ou: docker exec -i chwitiweb-postgres-1 psql -U chwitiweb -d chwitiweb < seed-news.sql
--
-- Notes:
-- - Les images sont NULL; à uploader via l'admin Directus puis mettre à jour les UUIDs
-- - L'auteur est NULL; les articles seront attribués automatiquement au compte admin
-- - Les slugs doivent être uniques

BEGIN;

-- ============================================================
-- ARTICLES ISSUS DU SITE ORIGINAL (chwitiweb.com)
-- ============================================================

INSERT INTO news (id, status, titre, slug, contenu, image, date_publication, tags, meta_description, auteur) VALUES
(
  'a1b2c3d4-0001-4000-8000-000000000001',
  'published',
  'JahSouldja & Empress Love en concert au Fifties',
  'jahsouldja-empress-love-en-concert-au-fifties',
  '<p>JAHSOULDJA et EMPRESS LOVE vous invitent le samedi 27 Avril à un concert live au restaurant Fifty''s à l''entrée de la route des plages.</p>
<p>Venez nombreux profiter de l''ambiance reggae dans ce lieu emblématique de Guyane. Une soirée prometteuse avec deux artistes de la scène locale qui sauront enflammer la piste de danse.</p>
<p>Au programme : performances live, sélections musicales et une atmosphère chaleureuse pour célébrer la musique reggae.</p>
<p>Entrée libre — Restauration sur place.</p>',
  NULL,
  '2019-04-15T09:27:00+00:00',
  '["concert", "reggae", "guyane", "jahsouldja"]'::jsonb,
  'JahSouldja et Empress Love en concert live au restaurant Fifty''s le 27 avril. Soirée reggae en Guyane.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000002',
  'published',
  'Chwitiweb vous recommande : La Kaz Island',
  'chwitiweb-vous-recommande-la-kaz-island',
  '<p>La Kaz Island, futur lieu mythique du reggae en Guyane, vous ouvre ses portes lors des répétitions du groupe "Yana Kultcha".</p>
<p>Profitez donc du reste de votre soirée dans l''ambiance chill et roots de ce lieu unique. La Kaz Island se positionne comme un espace culturel dédié aux musiques du monde et au reggae, avec des sessions acoustiques, des rencontres artistiques et une programmation régulière.</p>
<p>Un endroit où la musique, la culture et la convivialité se rencontrent. Si vous aimez le reggae et que vous êtes en Guyane, c''est l''endroit à connaître.</p>
<p>Suivez La Kaz Island sur les réseaux sociaux pour ne rien manquer de leur programmation !</p>',
  NULL,
  '2019-03-04T06:08:00+00:00',
  '["la kaz island", "guyane", "reggae", "culture"]'::jsonb,
  'La Kaz Island, lieu mythique du reggae en Guyane. Répétitions de Yana Kultcha et ambiance roots.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000003',
  'published',
  'Hugo Jah en concert au Cocosoda : Child of the Most High',
  'hugo-jah-en-concert-au-cocosoda-child-of-the-most-high',
  '<p>Chwitiweb vous invite au concert de Ras Hugo Jah, ce vendredi 8 Mars, au Coco Soda.</p>
<p>Un événement reggae organisé par le Coco Soda et Kabouka Prod, où se produira Hugo Jah accompagné de ses musiciens. Une soirée placée sous le signe de la musique roots et du message rasta.</p>
<p>Hugo Jah, artiste guyanais rayonnant, propose un reggae profond et engagé, porté par des textes en français et en créole. Son titre "Child of the Most High" est devenu un classique de la scène locale.</p>
<p>Ne manquez pas cette soirée exceptionnelle !</p>',
  NULL,
  '2019-03-01T20:24:00+00:00',
  '["concert", "hugo jah", "reggae", "cocosoda"]'::jsonb,
  'Concert de Ras Hugo Jah au Coco Soda le 8 mars. Événement reggae organisé par Kabouka Prod.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000004',
  'published',
  'Chwitiweb lance son application mobile',
  'chwitiweb-lance-son-application-mobile',
  '<p>Nous sommes fiers de vous présenter notre application mobile disponible sur iOS et Android.</p>
<p>Des heures de musique en continu, à l''horizon pour nos amateurs de reggae. L''application Chwitiweb vous permet d''écouter la webradio en toute simplicité, où que vous soyez.</p>
<h3>Ce que vous trouverez dans l''application :</h3>
<ul>
  <li>Écoute en direct de la webradio 100% reggae</li>
  <li>Historique des titres diffusés</li>
  <li>Envoi de dédicaces</li>
  <li>Accès aux podcasts et replays</li>
  <li>Notifications pour les événements et concerts</li>
</ul>
<p>Vini écoutez Chwitiweb ! Téléchargez l''application dès maintenant sur l''App Store et Google Play.</p>',
  NULL,
  '2019-02-09T05:57:00+00:00',
  '["application", "mobile", "ios", "android", "webradio"]'::jsonb,
  'L''application mobile Chwitiweb est disponible sur iOS et Android. Écoutez la webradio 100% reggae partout.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000005',
  'published',
  'Vacances de Carnaval — Centre de Loisirs',
  'vacances-de-carnaval-centre-de-loisirs',
  '<p>Pour les vacances de carnaval, l''association Kifénoupitit ouvre son centre de loisirs à l''école élémentaire du Parc Lindor.</p>
<p>Sur le thème "À la découverte du monde", les enfants pourront participer à de nombreuses activités : musique, danse, art plastique, sorties nature et bien plus.</p>
<p>Un programme riche et varié encadré par des professionnels passionnés, dans une ambiance conviviale et éducative.</p>
<p>Inscriptions ouvertes — Places limitées. Contactez l''association Kifénoupitit pour plus d''informations.</p>',
  NULL,
  '2019-02-03T17:19:00+00:00',
  '["carnaval", "centre de loisirs", "enfant", "guyane"]'::jsonb,
  'Centre de loisirs Kifénoupitit pour les vacances de carnaval à Cayenne. Activités pour enfants.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000006',
  'published',
  'Chwitiweb vous attend',
  'chwitiweb-vous-attend',
  '<p>La webradio Chwitiweb vous accueille nombreux pour profiter de l''ambiance 100% reggae.</p>
<p>Jeux concours, musique reggae en direct, découverte d''artistes, débats, émissions spéciales... Il y a toujours quelque chose à écouter sur Chwitiweb !</p>
<p>Rejoignez notre communauté d''auditeurs à travers le monde. La webradio est disponible 24h/24 et 7j/7, diffusee dans plus de 120 pays.</p>
<p>Écoutez-nous sur le site, l''application mobile, ou via votre lecteur de flux préféré. One Love !</p>',
  NULL,
  '2019-02-02T08:48:00+00:00',
  '["webradio", "reggae", "communaute"]'::jsonb,
  'La webradio Chwitiweb vous attend pour une ambiance 100% reggae. Jeux concours, musique, découvertes.',
  NULL
);

-- ============================================================
-- ARTICLES ADDITIONNELS POUR REMPLIR LE SITE
-- ============================================================

INSERT INTO news (id, status, titre, slug, contenu, image, date_publication, tags, meta_description, auteur) VALUES
(
  'a1b2c3d4-0001-4000-8000-000000000007',
  'published',
  'Bob Marley : l''héritage intemporel du roi du Reggae',
  'bob-marley-heritage-intemporel-roi-du-reggae',
  '<p>Plus de quarante ans après sa disparition, Bob Marley reste la figure de proue incontournable du reggae mondial. Son message de paix, d''unité et de résistance continue de résonner auprès de nouvelles générations.</p>
<h3>Une musique au service d''un message</h3>
<p>De "Get Up, Stand Up" à "One Love", les textes de Marley dépassent le simple cadre musical pour devenir des hymnes universels. En Guyane comme partout dans le monde, sa musique est la bande-son de moments de partage et de convivialité.</p>
<h3>L''influence sur la scène guyanaise</h3>
<p>Nombreux sont les artistes guyanais qui revendiquent l''influence de Bob Marley dans leur parcours musical. Des concerts hommage sont régulièrement organisés, témoignant de l''ancrage profond du reggae dans la culture locale.</p>
<p>Chwitiweb rend hommage à cet héritage chaque jour, en diffusant la musique qui porte ce message de liberté.</p>',
  NULL,
  '2024-11-15T10:00:00+00:00',
  '["bob marley", "reggae", "héritage", "culture"]'::jsonb,
  'L''héritage de Bob Marley continue d''influencer la musique reggae et la culture guyanaise.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000008',
  'published',
  'Découvrez la scène reggae de Guyane',
  'decouvrez-la-scene-reggae-de-guyane',
  '<p>La Guyane possède une scène reggae vibrante et méconnue. De Cayenne à Saint-Laurent-du-Maroni, des artistes talentueux portent haut les couleurs de cette musique aux rythmes chauds.</p>
<h3>Des artistes qui méritent d''être entendus</h3>
<p>Des groupes comme Yana Kultcha, des artistes comme Hugo Jah et JahSouldja, ou encore la chanteuse Empress Love — la scène guyanaise regorge de talents qui fusionnent reggae, dub, dancehall et musiques traditionnelles.</p>
<h3>Des lieux emblématiques</h3>
<p>La Kaz Island, le Coco Soda, le Fifty''s... Autant de lieux où le reggae résonne les soirs de concert. Des scènes intimistes qui offrent une proximité unique entre artistes et public.</p>
<p>Sur Chwitiweb, nous mettons en lumière ces artistes et ces lieux. Écoutez notre playlist "Reggae Guyane" pour découvrir les sons qui font bouger le département !</p>',
  NULL,
  '2024-12-01T08:00:00+00:00',
  '["guyane", "reggae", "scène locale", "artistes"]'::jsonb,
  'La scène reggae de Guyane est vibrante. Découvrez les artistes et lieux qui font vivre le reggae guyanais.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000009',
  'published',
  'Reggae et résistance : la musique comme arme de paix',
  'reggae-et-resistance-la-musique-comme-arme-de-paix',
  '<p>Le reggae a toujours été bien plus qu''un genre musical. Né dans les ghettos de Kingston, en Jamaïque, il est la voix des opprimés, le cri de ceux qui n''ont pas d''autre tribune.</p>
<h3>Des racines jamaïcaines à l''universalité</h3>
<p>Peter Tosh chantait "Equal Rights", Burning Spear dénonçait le néocolonialisme, et Bob Marley appelait à l''unité africaine. Le reggae est par essence une musique engagée, qui porte en elle les valeurs du mouvement Rastafari : respect de la nature, égalité, spiritualité.</p>
<h3>Un message qui traverse les frontières</h3>
<p>De la Jamaïque à la Guyane, de l''Afrique à l''Europe, le reggae a conquis le monde entier précisément parce que son message est universel. Partout où il y a des injustices, le reggae offre un espace de résistance pacifique et de solidarité.</p>
<p>Chwitiweb s''inscrit dans cette tradition : une radio libre, 100% reggae, qui donne la parole à celles et ceux qui portent ce message de paix.</p>',
  NULL,
  '2025-01-10T12:00:00+00:00',
  '["reggae", "résistance", "jamaïque", "rastafari"]'::jsonb,
  'Le reggae comme arme de paix et outil de résistance. Des racines jamaïcaines à l''universalité du message.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000010',
  'published',
  ' Nouvelle saison d''émissions sur Chwitiweb',
  'nouvelle-saison-emissions-sur-chwitiweb',
  '<p>Chwitiweb démarre une nouvelle saison riche en émissions ! Au programme : de nouvelles voix, de nouveaux formats et toujours la même passion pour le reggae.</p>
<h3>Les nouveautés de la saison</h3>
<p>Nous accueillons plusieurs nouveaux animateurs qui apporteront leur regard et leurs sélections musicales. Du roots au dub, en passant par le dancehall et la world music, la grille est plus éclectique que jamais.</p>
<h3>Les émissions phares de retour</h3>
<p>Retrouvez vos émissions préférées avec des plages horaires optimisées :</p>
<ul>
  <li>Des émissions matinales pour bien commencer la journée</li>
  <li>Des sessions dub en fin d''après-midi</li>
  <li>Des soirées thématiques le week-end</li>
  <li>Des émissions spéciales invités tout au long de la saison</li>
</ul>
<p>Consultez notre grille des émissions pour ne rien manquer !</p>',
  NULL,
  '2025-02-01T09:00:00+00:00',
  '["émissions", "saison", "animateurs", "programme"]'::jsonb,
  'Nouvelle saison d''émissions sur Chwitiweb : nouvelles voix, nouveaux formats et grille enrichie.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000011',
  'published',
  'Comment fonctionne une webradio ? Coulisses de Chwitiweb',
  'comment-fonctionne-une-webradio-coulisses-de-chwitiweb',
  '<p>Vous écoutez Chwitiweb tous les jours, mais savez-vous comment fonctionne une webradio ? Voici un aperçu des coulisses !</p>
<h3>La technique</h3>
<p>Chwitiweb utilise un serveur de diffusion (streaming) qui envoie la musique en temps réel vers vos appareils. Notre flux audio est encodé en MP3 haute qualité pour garantir une écoute optimale, même avec une connexion modeste.</p>
<h3>La programmation</h3>
<p>Derrière chaque émission, il y a un animateur passionné qui prépare ses sélections musicales, ses playlists et ses interventions. La programmation est conçue pour offrir une diversité d''écoute : du roots classique aux dernières sorties, en passant par des émissions thématiques.</p>
<h3>La communauté</h3>
<p>Chwitiweb, c''est aussi vous ! Vos dédicaces, vos retours et votre fidélité font vivre la radio. Nous lisons vos messages en antenne et adaptons la programmation en fonction de vos retours.</p>
<p>Merci de faire de Chwitiweb votre webradio préférée !</p>',
  NULL,
  '2025-03-15T14:00:00+00:00',
  '["webradio", "coulisses", "technique", "communauté"]'::jsonb,
  'Découvrez le fonctionnement d''une webradio : technique, programmation et communauté autour de Chwitiweb.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000012',
  'published',
  'La playlist Chwitiweb : les 20 titres les plus diffusés ce mois-ci',
  'playlist-chwitiweb-20-titres-les-plus-diffuses',
  '<p>Chaque mois, Chwitiweb dresse le palmarès des titres les plus diffusés sur son antenne. Voici le top 20 de ce mois !</p>
<h3>Le classement</h3>
<p>On retrouve des classiques intemporels aux côtés de nouveautés qui montent en puissance. Le reggae contemporain se porte bien, avec plusieurs titres issus des dernières productions jamaïcaines et européennes.</p>
<p>Parmi les titres phares de ce mois :</p>
<ul>
  <li>Des artistes jamaïcains confirmés</li>
  <li>Des pépites de la scène européenne</li>
  <li>Des découvertes guyanaises à ne pas manquer</li>
  <li>Des classiques roots qui ne vieillissent jamais</li>
</ul>
<p>Retrouvez notre playlist complète sur la page <a href="/musiques-1">Musiques</a> et notre top 10 sur la page dédiée !</p>',
  NULL,
  '2025-04-20T11:00:00+00:00',
  '["playlist", "top 20", "musique", "classement"]'::jsonb,
  'Le top 20 des titres les plus diffusés sur Chwitiweb ce mois-ci. Reggae, roots et découvertes.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000013',
  'published',
  'Sound System : l''art de faire résonner le reggae en plein air',
  'sound-system-lart-de-faire-resonner-le-reggae-en-plein-air',
  '<p>Le sound system est bien plus qu''un simple équipement de sono : c''est une culture, un art de vivre, et l''âme même des rassemblements reggae.</p>
<h3>Des origines jamaïcaines</h3>
<p>Né dans les années 1950 dans les quartiers populaires de Kingston, le sound system est à l''origine du reggae tel qu''on le connaît. Avant que les studios d''enregistrement n''existent, c''est dans la rue, autour de ces systèmes de sonorisation géants, que la musique se fait entendre.</p>
<h3>Le sound system en Guyane</h3>
<p>La tradition du sound system a traversé l''Atlantique pour s''installer dans les Caraïbes et en Guyane. Lors de fêtes et de soirées en plein air, les sound systems locaux font vibrer les basses et les amplis avec une énergie contagieuse.</p>
<p>Chwitiweb soutient la culture sound system en diffusant les artistes qui perpétuent cette tradition et en relayant les événements sound system de la région.</p>',
  NULL,
  '2025-05-05T16:00:00+00:00',
  '["sound system", "culture", "jamaïque", "guyane"]'::jsonb,
  'Le sound system : des origines jamaïcaines à la scène guyanaise. L''art de faire résonner le reggae.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000014',
  'published',
  'Interview exclusive : la parole aux artistes de Chwitiweb',
  'interview-exclusive-la-parole-aux-artistes-de-chwitiweb',
  '<p>Régulièrement, Chwitiweb donne la parole aux artistes qui font la scène reggae. Aujourd''hui, on vous présente nos dernières interviews !</p>
<h3>Des artistes qui partagent leur vision</h3>
<p>Lors de nos émissions spéciales, nous recevons des artistes locaux et internationaux pour des interviews intimes et inspirantes. Ils partagent leur parcours, leurs inspirations, et leur vision du reggae aujourd''hui.</p>
<h3>Prochains invités</h3>
<p>Des artistes guyanais et caribéens sont attendus dans nos studios dans les semaines à venir. Si vous avez des questions à leur poser, envoyez-les via notre page <a href="/dedicaces-1">Dédicaces</a> !</p>
<p>Restez connectés pour ne rien manquer de nos prochains épisodes. One Love !</p>',
  NULL,
  '2025-05-20T10:00:00+00:00',
  '["interview", "artistes", "émission", "invités"]'::jsonb,
  'Interviews exclusives d''artistes reggae sur Chwitiweb. Découvrez les parcours et inspirations des artistes.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000015',
  'published',
  'Fête de la Musique : Chwitiweb en direct toute la nuit !',
  'fete-de-la-musique-chwitiweb-en-direct-toute-la-nuit',
  '<p>Pour la Fête de la Musique, Chwitiweb vous prépare une soirée exceptionnelle avec une programmation spéciale en direct !</p>
<h3>Au programme</h3>
<ul>
  <li>À partir de 18h : warm-up roots & culture</li>
  <li>À partir de 20h : émission spéciale avec invités en studio</li>
  <li>À partir de 22h : session dub & sound system</li>
  <li>Toute la nuit : mix exclusif par nos animateurs</li>
</ul>
<h3>Participez !</h3>
<p>Envoyez vos dédicaces et messages pendant l''émission ! Nous lirons vos messages en direct et diffuserons vos morceaux préférés.</p>
<p>Rendez-vous le 21 juin sur Chwitiweb pour une nuit de musique, de partage et de vibes positifs !</p>',
  NULL,
  '2025-06-01T08:00:00+00:00',
  '["fête de la musique", "direct", "spécial", "dédicaces"]'::jsonb,
  'Spécial Fête de la Musique sur Chwitiweb : programmation en direct, invités et session dub toute la nuit.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000016',
  'published',
  'Le dub : l''autre visage du reggae',
  'le-dub-lautre-visage-du-reggae',
  '<p>Si le reggae est la mélodie, le dub en est le visage sombre et fascinant. Plongée dans un genre qui a révolutionné la production musicale.</p>
<h3>Qu''est-ce que le dub ?</h3>
<p>Né dans les studios de Kingston dans les années 1970, le dub est une version instrumentale et réverbérée du reggae. Les producteurs jamaïcains, comme King Tubby et Lee "Scratch" Perry, ont poussé les limites de la créativité sonore en manipulant les bandes, en ajoutant des effets et en supprimant les voix pour ne garder que le groove et la basse.</p>
<h3>L''influence mondiale du dub</h3>
<p>Le dub a influencé la musique électronique, le hip-hop, la techno et même la musique de film. En France et en Guyane, la scène dub est dynamique avec des sound systems et des festivals dédiés.</p>
<p>Sur Chwitiweb, nous diffusons régulièrement des sessions dub. Écoutez nos émissions spéciales dub dans la grille des programmes !</p>',
  NULL,
  '2025-06-15T14:00:00+00:00',
  '["dub", "reggae", "king tubby", "production musicale"]'::jsonb,
  'Le dub : l''autre visage du reggae. De King Tubby à la scène électronique moderne.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000017',
  'published',
  'Chwitiweb fête ses anniversaires ! Merci pour votre fidélité',
  'chwitiweb-fete-ses-anniversaires-merci-pour-votre-fidelite',
  '<p>Chwitiweb continue de grandir grâce à vous ! Notre webradio 100% reggae souffle ses bougies et on vous invite à célébrer avec nous.</p>
<h3>Une communauté qui grandit</h3>
<p>Écoutée dans plus de 120 pays, Chwitiweb rassemble des auditeurs passionnés de reggae, du roots au dancehall, en passant par le dub et la world music. Chaque jour, de nouveaux auditeurs découvrent notre antenne et rejoignent la communauté.</p>
<h3>Merci !</h3>
<p>C''est grâce à vous — vos dédicaces, vos retours, votre enthousiasme — que Chwitiweb continue d''exister et de se développer. Notre mission reste la même : diffuser le meilleur du reggae, 24h/24 et 7j/7, gratuitement et librement.</p>
<p>Pour célébrer, on prépare une programmation spéciale avec des invités surprises, des classiques du reggae et des morceaux jamais diffusés. Restez à l''écoute !</p>',
  NULL,
  '2025-07-01T09:00:00+00:00',
  '["anniversaire", "communauté", "célébration", "remerciement"]'::jsonb,
  'Chwitiweb fête ses anniversaires ! Merci à notre communauté dans plus de 120 pays.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000018',
  'published',
  'Roots, Culture & Reality : guide des sous-genres du reggae',
  'roots-culture-reality-guide-des-sous-genres-du-reggae',
  '<p>Le reggae n''est pas un genre monolithique. De ses racines spirituelles à ses branches les plus modernes, il se décline en une multitude de sous-genres. Voici un guide pour s''y retrouver.</p>
<h3>Roots Reggae</h3>
<p>Le roots reggae est la forme la plus spirituelle et engagée du reggae. Avec des textes inspirés du mouvement Rastafari, il parle de rédemption, de rapatriement en Afrique et de justice sociale. Bob Marley, Burning Spear, Culture en sont les figures emblématiques.</p>
<h3>Dancehall</h3>
<p>Apparu dans les années 1980, le dancehall est plus énergique, plus brut, et souvent plus controversé. Il met l''accent sur le rythme et la performance vocale (toasting). Shabba Ranks, Buju Banton, Sean Paul en sont des représentants notoires.</p>
<h3>Dub</h3>
<p>Version instrumentale et expérimentale du reggae, le dub est un terrain de jeu pour les producteurs. Basses profondes, échos, réverbérations — le dub crée des paysages sonores hypnotiques.</p>
<h3>Reggae moderne / New Roots</h3>
<p>Des artistes comme Chronixx, Protoje ou Koffee incarnent le renouveau du reggae, en fusionnant les codes traditionnels avec des productions contemporaines.</p>
<p>Sur Chwitiweb, nous diffusons tous ces sous-genres et bien d''autres. Explorez notre grille d''émissions !</p>',
  NULL,
  '2025-07-20T12:00:00+00:00',
  '["roots", "dancehall", "dub", "sous-genres", "guide"]'::jsonb,
  'Guide des sous-genres du reggae : roots, dancehall, dub, new roots et plus.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000019',
  'published',
  'Rastafari et musique : spiritualité et résistance',
  'rastafari-et-musique-spiritualite-et-resistance',
  '<p>Le mouvement Rastafari est indissociable du reggae. Comprendre cette spiritualité, c''est comprendre les racines profondes de cette musique.</p>
<h3>Les origines</h3>
<p>Né en Jamaïque dans les années 1930, le mouvement Rastafari est une foi qui vénère l''Empereur éthiopien Hailé Sélassié Ier comme un messie. Il prône le retour en Afrique, la vie en harmonie avec la nature et la résistance contre l''oppression coloniale.</p>
<h3>Le reggae comme vecteur</h3>
<p>Le reggae a été le véhicule principal de diffusion du message rastafari à travers le monde. Les dreadlocks, les couleurs rouge-or-vert, le nyabinghi (percussion rituelle) — tous ces éléments se sont répandus grâce à la musique.</p>
<h3>Au-delà du cliché</h3>
<p>Le Rastafari est souvent réduit à des stéréotypes, mais c''est un mouvement spirituel profond avec une philosophie de vie cohérente. Sur Chwitiweb, nous respectons cette culture et la partageons avec nos auditeurs.</p>',
  NULL,
  '2025-08-10T15:00:00+00:00',
  '["rastafari", "spiritualité", "jamaïque", "culture"]'::jsonb,
  'Le mouvement Rastafari et son lien profond avec la musique reggae. Spiritualité et résistance.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000020',
  'published',
  'Top 10 albums reggae indispensables',
  'top-10-albums-reggae-indispensables',
  '<p>Selecta, voici notre sélection des 10 albums reggae absolument indispensables. Que vous soyez débutant ou amateur confirmé, ces albums sont des piliers de la musique jamaïcaine.</p>
<h3>Le classement</h3>
<ol>
  <li><strong>Bob Marley — Exodus</strong> (1977) : L''album qui a conquis le monde</li>
  <li><strong>Burning Spear — Marcus Garvey</strong> (1976) : Le roots pur et dur</li>
  <li><strong>Peter Tosh — Legalize It</strong> (1976) : L''engagement au service de la liberté</li>
  <li><strong>Dennis Brown — Money in My Pocket</strong> (1979) : Le prince du reggae</li>
  <li><strong>Jimmy Cliff — The Harder They Come</strong> (1972) : La bande-sons d''une révolution</li>
  <li><strong>Toots & The Maytals — Funky Kingston</strong> (1973) : L''énergie brute</li>
  <li><strong>Black Uhuru — Red</strong> (1981) : Le reggae moderne</li>
  <li><strong>Steel Pulse — Handsworth Revolution</strong> (1978) : Le reggae britannique</li>
  <li><strong>Culture — Two Sevens Clash</strong> (1977) : La prophétie roots</li>
  <li><strong>Chronixx — Chronology</strong> (2017) : Le renouveau</li>
</ol>
<p>Retrouvez les titres de ces albums en rotation sur Chwitiweb !</p>',
  NULL,
  '2025-09-01T10:00:00+00:00',
  '["top 10", "albums", "classique", "sélection"]'::jsonb,
  'Les 10 albums reggae indispensables selon Chwitiweb. De Bob Marley à Chronixx.',
  NULL
),

(
  'a1b2c3d4-0001-4000-8000-000000000021',
  'draft',
  'Concert spécial fin d''année : restez connectés !',
  'concert-special-fin-dannee-restez-connectes',
  '<p>Chwitiweb prépare un événement spécial pour clôturer l''année en beauté ! Détails à venir très bientôt...</p>
<p>En attendant, réservez votre soirée du 31 décembre pour une nuit de reggae, de dub et de vibes positifs sur notre antenne.</p>
<p>Suivez-nous sur les réseaux sociaux pour être les premiers informés !</p>',
  NULL,
  '2025-12-28T08:00:00+00:00',
  '["concert", "fin d''année", "événement", "spécial"]'::jsonb,
  'Événement spécial fin d''année sur Chwitiweb. Restez connectés pour les détails !',
  NULL
);

COMMIT;