import Stripe from 'stripe';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';
import {shopifyApi} from '@shopify/shopify-api';
import twilio from 'twilio';
new Stripe('SYNTHETIC_CONSUMER_SENTINEL');
const client = new OpenAI({apiKey:'SYNTHETIC_CONSUMER_SENTINEL'});
new Anthropic();
shopifyApi({});
twilio();

// Static qualification fixture. This function is never invoked.
function retiredModelFixture() {
  return client.completions.create({ model: 'text-davinci-003', prompt: 'synthetic' });
}
