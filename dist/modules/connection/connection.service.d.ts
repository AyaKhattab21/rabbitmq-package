import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Channel } from 'amqplib';
export declare class ConnectionService implements OnModuleInit, OnModuleDestroy {
    private readonly uri;
    private connection;
    private channel;
    constructor(uri: string);
    onModuleInit(): Promise<void>;
    connect(uri: string): Promise<Channel | null>;
    getChannel(): Channel;
    onModuleDestroy(): Promise<void>;
}
