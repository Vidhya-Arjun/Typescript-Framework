import {test} from '@playwright/test';
import { login,getEventTitles } from '../login.helper';

test("login validation",async({page}) =>{
    await login(page,'academy@gmail.com','IamBest!2');
    const titles = await getEventTitles(page);
    console.log('Event titles:', titles);
})