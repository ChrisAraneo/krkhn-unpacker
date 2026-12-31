import type { RuleBase } from './types/rule-base';

export const serializeRuleBase = (ruleBase: RuleBase): Uint8Array => ruleBase.data;
