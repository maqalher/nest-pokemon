import { Injectable } from '@nestjs/common';
import { PokeResponse } from './interfaces/poke-response.interface';
import { Pokemon } from 'src/pokemon/entities/pokemon.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
// import axios, { AxiosInstance } from 'axios';
import { AxiosAdapter } from 'src/common/adapters/axios.adapter';

@Injectable()
export class SeedService {

  // private readonly axios: AxiosInstance = axios; 

  constructor(
    @InjectModel( Pokemon.name )
    private readonly pokemonModel: Model<Pokemon>,
    private readonly http: AxiosAdapter
  ){}

  async executeSeed() {

    await this.pokemonModel.deleteMany({})

    // const {data} = await this.axios.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=650')
    const data = await this.http.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=650')

    // const insertPomisesArray: Promise<any>[] = []

    // data.results.forEach(async({name, url}) => {
    //   const segments = url.split('/')
    //   const no = +segments[segments.length  - 2]
    //   // console.log({name, no});

    //   // const pokemon = await this.pokemonModel.create({name, no})
    //   insertPomisesArray.push(
    //     this.pokemonModel.create({name, no})
    //   )
    // })

    // await Promise.all(insertPomisesArray)
    // // return data.results

    const pokeonToInsert: {name: string, no: number}[] = []

    data.results.forEach(async({name, url}) => {
      const segments = url.split('/')
      const no = +segments[segments.length  - 2]

      pokeonToInsert.push({name, no})
    })
    await this.pokemonModel.insertMany(pokeonToInsert)

    
    return 'Seed Executed'
  }
}
