#!/usr/bin/env node

import { Command } from 'commander';

const program = new Command();

program
  .name('awsops')
  .description('DevOps CLI tool for common AWS tasks')
  .version('0.1.0');

// Commands will be added in chapters 5-7

program.parse();
