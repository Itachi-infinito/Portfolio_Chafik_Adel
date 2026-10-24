import { useEffect } from 'react'

// Met à jour le titre de l'onglet lors de la navigation interne.
// Au premier chargement, le titre vient déjà du HTML pré-généré.
export const useDocumentTitle = title => {
  useEffect(() => {
    document.title = title
  }, [title])
}
