/* ----------------------------------------------------------------------------
 * Image sourcing — real Indian ethnic-wear photography from Wikimedia Commons
 * (free licenses, stable CDN). Addressed deterministically by seed so every
 * slot is stable across renders/builds. No proprietary Zimonza imagery is used.
 * The UI keeps a gradient fallback (see Placeholder) for any load error.
 * ------------------------------------------------------------------------- */

const SAREE = [
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Embroidery_on_a_saree_01.jpg/960px-Embroidery_on_a_saree_01.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Embroidery_on_a_saree_04.jpg/960px-Embroidery_on_a_saree_04.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Sambhalpuri_Saree_%28Blue%29.jpg/960px-Sambhalpuri_Saree_%28Blue%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/9/94/Saree_image.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Sari_2.jpg/960px-Sari_2.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Sari_on_mannequin_for_demo.jpg/960px-Sari_on_mannequin_for_demo.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Sari.jpg/960px-Sari.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Nepali_Bride.jpg/960px-Nepali_Bride.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Bride_offering_her_respects_to_God_through_a_traditional_gesture_known_as_Namaskaram_%2801%29-1.jpg/960px-Bride_offering_her_respects_to_God_through_a_traditional_gesture_known_as_Namaskaram_%2801%29-1.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Sujata_Mohapatra_02.jpg/960px-Sujata_Mohapatra_02.jpg',
]

const LEHENGA = [
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/A-store-person-showcases-a-lehenga.jpg/960px-A-store-person-showcases-a-lehenga.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Close-up_of_a_red_velvet_lehenga_with_intricate_gold_embroidery%2C_featuring_a_choli_and_a_flowing_skirt.jpg/960px-Close-up_of_a_red_velvet_lehenga_with_intricate_gold_embroidery%2C_featuring_a_choli_and_a_flowing_skirt.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Designer_lehenga_%2C_Bridal_wear_%2C_Wedding_wear_%2C_Riantas_sumanjima.jpg/960px-Designer_lehenga_%2C_Bridal_wear_%2C_Wedding_wear_%2C_Riantas_sumanjima.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/0/03/Ethnic.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/d/d1/Ethnic_wear_for_women_Blue_Lehenga.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Historical_1960s_Bridal_Lehenga_Design.png/960px-Historical_1960s_Bridal_Lehenga_Design.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Indian_woman_wearing_choli_and_lehenga%2C_Oct._2019.jpg/960px-Indian_woman_wearing_choli_and_lehenga%2C_Oct._2019.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Lehenga-Choli_%286375587865%29.jpg/960px-Lehenga-Choli_%286375587865%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Studded_Lehenga.jpg/960px-Studded_Lehenga.jpg',
]

const SALWAR = [
  'https://upload.wikimedia.org/wikipedia/commons/0/04/Girl_in_salwar_kameez.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/2/21/In_my_salwar_suit.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Shalwar_kameez_%281710604%29.jpg/960px-Shalwar_kameez_%281710604%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Shalwar_kameez_%281710606%29.jpg/960px-Shalwar_kameez_%281710606%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Shalwar_kameez_%281710609%29.jpg/960px-Shalwar_kameez_%281710609%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Shalwar_kameez_Colours.jpg/960px-Shalwar_kameez_Colours.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/d/de/Siddi_woman_in_salwar_kameez_%2816094755333%29.jpg',
]

const SHERWANI = [
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/A_Bridegroom_dress_for_Indian_wedding.jpg/960px-A_Bridegroom_dress_for_Indian_wedding.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/A_dress_for_bridegroom_for_Indian_wedding.jpg/960px-A_dress_for_bridegroom_for_Indian_wedding.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Two_traditional_Indian_wedding_dresses_with_intricate_gold_zari_work.jpg/960px-Two_traditional_Indian_wedding_dresses_with_intricate_gold_zari_work.jpg',
]

/** Combined pool — saree-heavy, since this is primarily a saree store. */
const ALL = [...SAREE, ...SAREE, ...LEHENGA, ...SALWAR, ...SHERWANI]

const POOLS: Record<string, string[]> = {
  saree: SAREE,
  'zimonza-exclusive': SAREE,
  'new-arrival': [...SAREE, ...LEHENGA],
  bestseller: [...SAREE, ...LEHENGA],
  'lehenga-choli': LEHENGA,
  'salwar-kameez': SALWAR,
  gown: [...LEHENGA, ...SALWAR],
  'co-ord-set': [...SALWAR, ...SAREE],
  sherwani: SHERWANI,
}

/**
 * Deterministic ethnic-wear image for a slot. `category` narrows the pool so
 * the lehenga page shows lehengas, the saree page shows sarees, etc.
 */
export function ethnicImage(seed: number, category?: string): string {
  const pool = (category && POOLS[category]) || ALL
  const idx = Math.abs(Math.round(seed)) % pool.length
  return pool[idx]
}
