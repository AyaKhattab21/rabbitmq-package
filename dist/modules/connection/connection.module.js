"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ConnectionModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionModule = void 0;
// src/modules/connection/connection.module.ts
const common_1 = require("@nestjs/common");
const connection_service_1 = require("./connection.service");
let ConnectionModule = ConnectionModule_1 = class ConnectionModule {
    static register(uri = 'amqp://guest:guest@localhost:5672') {
        return {
            module: ConnectionModule_1,
            providers: [
                {
                    provide: 'RABBIT_URI',
                    useValue: uri,
                },
                connection_service_1.ConnectionService,
            ],
            exports: [connection_service_1.ConnectionService],
        };
    }
};
exports.ConnectionModule = ConnectionModule;
exports.ConnectionModule = ConnectionModule = ConnectionModule_1 = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({})
], ConnectionModule);
