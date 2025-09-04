class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1Str, brinquedosPessoa2Str, animaisStr) {
    const todosAnimais = {
      'REX': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'MIMI': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'FOFO': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'ZERO': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'BOLA': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'BEBE': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'LOCO': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };

    const todosBrinquedos = new Set();
    for (const animal of Object.values(todosAnimais)) {
      animal.brinquedos.forEach(brinquedo => todosBrinquedos.add(brinquedo));
    }

    // 1. Parsing e validação inicial dos dados
    const brinquedosPessoa1 = this.parseInput(brinquedosPessoa1Str);
    const brinquedosPessoa2 = this.parseInput(brinquedosPessoa2Str);
    const animaisDesejados = this.parseInput(animaisStr);

    if (this.temDuplicatas(brinquedosPessoa1) || this.temDuplicatas(brinquedosPessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }
    if (this.temDuplicatas(animaisDesejados)) {
      return { erro: 'Animal inválido' };
    }

    if (!this.validarItens(brinquedosPessoa1, todosBrinquedos) || !this.validarItens(brinquedosPessoa2, todosBrinquedos)) {
      return { erro: 'Brinquedo inválido' };
    }
    if (!this.validarItens(animaisDesejados, new Set(Object.keys(todosAnimais)))) {
      return { erro: 'Animal inválido' };
    }
    
    // 2. Lógica de adoção
    const adocoes = [];
    let contadorAdocoesPessoa1 = 0;
    let contadorAdocoesPessoa2 = 0;

    for (const nomeAnimal in animaisDesejados) {
      const animal = todosAnimais[animaisDesejados[nomeAnimal]];
      
      const pessoa1PodeAdotar = (contadorAdocoesPessoa1 < 3) && this.verificarAptidao(animal, brinquedosPessoa1, animaisDesejados.length);
      const pessoa2PodeAdotar = (contadorAdocoesPessoa2 < 3) && this.verificarAptidao(animal, brinquedosPessoa2, animaisDesejados.length);

      let adotadoPor = 'abrigo';

      // Regra 4: Se ambas as pessoas estiverem aptas, o animal fica no abrigo
      if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
        adotadoPor = 'abrigo';
      } else if (pessoa1PodeAdotar) {
        adotadoPor = 'pessoa 1';
        contadorAdocoesPessoa1++;
      } else if (pessoa2PodeAdotar) {
        adotadoPor = 'pessoa 2';
        contadorAdocoesPessoa2++;
      }

      // Correção da formatação para a saída
      const nomeAnimalFormatado = animaisDesejados[nomeAnimal].charAt(0) + animaisDesejados[nomeAnimal].slice(1).toLowerCase();
      adocoes.push(`${nomeAnimalFormatado} - ${adotadoPor}`);
    }

    // 3. Ordenar a lista final em ordem alfabética e retornar
    adocoes.sort();
    return { lista: adocoes };
  }

  parseInput(str) {
    return str.split(',').map(item => item.trim().toUpperCase()).filter(item => item.length > 0);
  }

  temDuplicatas(arr) {
    return new Set(arr).size !== arr.length;
  }

  validarItens(itens, conjuntoValidos) {
    return itens.every(item => conjuntoValidos.has(item));
  }

  verificarAptidao(animal, brinquedosPessoa, numeroDeAnimais) {
    const brinquedosFavoritos = animal.brinquedos;
    
    switch (animal.tipo) {
      case 'gato':
      case 'cão':
        // Regras 1 e 2: A pessoa pode ter brinquedos extras, contanto que os favoritos do animal estejam na ordem correta
        return this.contemSubsequencia(brinquedosPessoa, brinquedosFavoritos);
      case 'jabuti':
        // Regra 6: Loco não se importa com a ordem e precisa de outro animal como companhia
        return numeroDeAnimais > 1 && this.contemTodos(brinquedosPessoa, brinquedosFavoritos);
      default:
        return false;
    }
  }

  contemSubsequencia(arrGrande, arrPequeno) {
    if (arrPequeno.length === 0) return true;
    let indexPequeno = 0;
    for (let i = 0; i < arrGrande.length; i++) {
      if (arrGrande[i] === arrPequeno[indexPequeno]) {
        indexPequeno++;
      }
      if (indexPequeno === arrPequeno.length) {
        return true;
      }
    }
    return false;
  }

  contemTodos(arrGrande, arrPequeno) {
    if (arrPequeno.length === 0) return true;
    const mapaFrequencia = {};
    for (const item of arrGrande) {
      mapaFrequencia[item] = (mapaFrequencia[item] || 0) + 1;
    }
    
    for (const item of arrPequeno) {
      if (!mapaFrequencia[item] || mapaFrequencia[item] === 0) {
        return false;
      }
      mapaFrequencia[item]--;
    }
    return true;
  }
}

export { AbrigoAnimais as AbrigoAnimais };