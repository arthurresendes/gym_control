import React from 'react'
import { useContext } from 'react'
import { BuscaEquipamento } from '../context/BuscaEquipamento'

export const useBuscaEquipamento = () => {
    const context = useContext(BuscaEquipamento)

    return context
}