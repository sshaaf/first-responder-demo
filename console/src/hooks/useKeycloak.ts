'use client'

import { useKeycloak as useReactKeycloak } from 'react-keycloak'

export function useKeycloak() {
  const { keycloak, initialized } = useReactKeycloak()
  
  return {
    keycloak,
    initialized,
    isAuthenticated: keycloak?.authenticated || false,
    user: keycloak?.tokenParsed,
    login: () => keycloak?.login(),
    logout: () => keycloak?.logout(),
    token: keycloak?.token,
  }
}
