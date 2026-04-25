import 'dotenv/config';
//import { get } from 'env-var';
import env from 'env-var';

export const envs = {
    POSTGRES_URL: env.get('POSTGRES_URL').required().asString(),
    PORT: env.get('PORT').required().asPortNumber(),
    PUBLIC_PATH: env.get('PUBLIC_PATH').default('./public').required().asString(),    
}