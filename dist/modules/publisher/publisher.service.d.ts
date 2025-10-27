import { ConnectionService } from '../connection/connection.service';
export declare class PublisherService {
    private readonly connection;
    constructor(connection: ConnectionService);
    publish(serviceName: string, log: any): Promise<void>;
}
