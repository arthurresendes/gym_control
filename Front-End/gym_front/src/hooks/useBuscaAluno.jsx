import React from 'react'
import { useContext } from 'react'
import { BuscaAluno } from '../context/BuscaAluno'

export const useBuscaAluno = () => {
    const context = useContext(BuscaAluno)

    return context
}