import { flatMap, map, replace } from 'lodash-es';
import type ts from 'typescript';
import { toAllNodes } from './internal/to-all-nodes';
import { toEditsMidStep } from './internal/to-edits-mid-step';
import { toLodashMutations } from './internal/to-lodash-mutations';
import { toUnusedImports } from './internal/to-unused-imports';
import { toFileRules } from './internal/to-file-rules';
import { toLine } from './internal/to-line';
import { toNodeRules } from './internal/to-node-rules';
import type { FileFacts } from './types/file-facts';
import type { Violation } from './types/violation';

const COMMENT_PATTERN = /(^|\n)[ \t]*\/\/(?!\s*(eslint|@ts-|prettier|style:))/g;

const toText = (node: ts.Node, source: ts.SourceFile): string =>
  replace(node.getText(source).split('\n')[0] ?? '', /\s+/g, ' ').slice(0, 90);

const toNodeViolations = ({ file, source, isBarrel, isSpec }: FileFacts): Violation[] =>
  flatMap(toAllNodes(source), (node) =>
    map(toNodeRules(node, isBarrel, isSpec), (rule): Violation => ({
      rule,
      file,
      line: toLine(source, node.getStart(source)),
      text: toText(node, source),
    })),
  );

const toFileViolations = ({ file, source, isBarrel, isSpec }: FileFacts): Violation[] =>
  map(toFileRules(file, source, isBarrel, isSpec), (rule): Violation => ({
    rule,
    file,
    line: 1,
    text: '',
  }));

const toCommentViolations = ({ file, source, isSpec }: FileFacts): Violation[] =>
  isSpec
    ? []
    : map([...source.getFullText().matchAll(COMMENT_PATTERN)], (occurrence): Violation => ({
        rule: 'FP-COMMENT',
        file,
        line: toLine(source, occurrence.index ?? 0),
        text: '',
      }));

const toMutationViolations = ({ file, source, isSpec }: FileFacts): Violation[] =>
  isSpec
    ? []
    : map(toLodashMutations(source), (call): Violation => ({
        rule: 'FP-LODASH-MUTATION',
        file,
        line: toLine(source, call.getStart(source)),
        text: toText(call, source),
      }));

const toImportViolations = ({ file, source }: FileFacts): Violation[] =>
  map(toUnusedImports(source), (binding): Violation => ({
    rule: 'FP-UNUSED-IMPORT',
    file,
    line: toLine(source, binding.getStart(source)),
    text: binding.text,
  }));

const toEditStepViolations = ({ file, source, isSpec }: FileFacts): Violation[] =>
  isSpec
    ? []
    : map(toEditsMidStep(source), (call): Violation => ({
        rule: 'FP-EDIT-MID-STEP',
        file,
        line: toLine(source, call.getStart(source)),
        text: toText(call, source),
      }));

export const checkFile = (facts: FileFacts): Violation[] => [
  ...toNodeViolations(facts),
  ...toFileViolations(facts),
  ...toCommentViolations(facts),
  ...toImportViolations(facts),
  ...toMutationViolations(facts),
  ...toEditStepViolations(facts),
];
