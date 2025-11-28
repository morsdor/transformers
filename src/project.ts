import { makeProject } from '@motion-canvas/core';

import introRnn from './scenes/1_intro_rnn?scene';
import bottleneck from './scenes/2_bottleneck?scene';
import attentionConcept from './scenes/3_attention_concept?scene';
import architecture from './scenes/4_architecture?scene';
import embeddings from './scenes/5_embeddings?scene';
import qkvAnalogy from './scenes/6_qkv_analogy?scene';
import dotProduct from './scenes/7_dot_product?scene';
import scaling from './scenes/8_scaling?scene';
import weightedSum from './scenes/9_weighted_sum?scene';
import matrix from './scenes/10_matrix?scene';
import multiHead from './scenes/11_multi_head?scene';
import maskedAttention from './scenes/12_masked_attention?scene';
import addNorm from './scenes/13_add_norm?scene';
import ffn from './scenes/14_ffn?scene';
import impact from './scenes/15_impact?scene';

import { Colors } from './styles';

export default makeProject({
  scenes: [introRnn, bottleneck, attentionConcept, architecture, embeddings, qkvAnalogy, dotProduct, scaling, weightedSum, matrix, multiHead, maskedAttention, addNorm, ffn, impact],
});
