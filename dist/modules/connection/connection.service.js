"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionService = void 0;
const common_1 = require("@nestjs/common");
const amqplib_1 = require("amqplib");
let ConnectionService = class ConnectionService {
    constructor(uri) {
        this.uri = uri;
        this.connection = null;
        this.channel = null;
    }
    async onModuleInit() {
        await this.connect(this.uri);
    }
    async connect(uri) {
        if (!this.connection) {
            this.connection = await (0, amqplib_1.connect)(uri);
            this.channel = await this.connection.createChannel();
            await this.channel.assertExchange('logs', 'topic', { durable: true });
            await this.channel.assertQueue('ayanow.logs', { durable: true });
            await this.channel.bindQueue('ayanow.logs', 'logs', 'ayanow.logs');
            await this.channel.assertQueue('ayapay.logs', { durable: true });
            await this.channel.bindQueue('ayapay.logs', 'logs', 'ayapay.logs');
            await this.channel.assertQueue('aya.logs', { durable: true });
            await this.channel.bindQueue('aya.logs', 'logs', 'aya.logs');
        }
        return this.channel;
    }
    getChannel() {
        if (!this.channel)
            throw new Error('RabbitMQ not connected yet');
        return this.channel;
    }
    async onModuleDestroy() {
        await this.channel?.close();
        await this.connection?.close();
    }
};
exports.ConnectionService = ConnectionService;
exports.ConnectionService = ConnectionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('RABBIT_URI')),
    __metadata("design:paramtypes", [String])
], ConnectionService);
