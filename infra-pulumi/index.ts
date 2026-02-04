import * as pulumi from '@pulumi/pulumi';
import * as aws from '@pulumi/aws';

// Infrastructure will be added in chapter 15

export const stackName = pulumi.getStack();
