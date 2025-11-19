import { Column, CreateDateColumn, DeleteDateColumn, Entity, UpdateDateColumn } from "typeorm";

@Entity()
export class Client {
    @Column({type:'bigint',width:200,unsigned:true,primary:true,generated:true})
    id:number;

    @Column({type:'varchar',length:250,nullable:true})
    name:string;

    @Column({type:'varchar',length:250,nullable:true})
    surname:string;

    @Column({type:'varchar',length:250,nullable:false,unique:true})
    full_name:string;

    @Column({type:'varchar',length:30,nullable:false,default:'DNI'})
    type_document:string;

    @Column({type:'varchar',length:30,nullable:false,unique:true})
    n_document:string;

    @Column({type:'varchar',length:250,nullable:false})
    email:string;

    @Column({type:'varchar',length:15,nullable:false})
    phone:string;

    @Column({type:'tinyint',width:1,unsigned:true,default:1,comment:'1 CLIENTE PERSONA NATURAL Y 2 CLIENTE EMPRESA'})
    type_client:number;

    @CreateDateColumn({name:'created_at',type:'timestamp',precision:6,default: () => 'CURRENT_TIMESTAMP(6)'})
    createdAt:Date;

    @UpdateDateColumn({name:'updated_at',type:'timestamp',precision:6,default: () => 'CURRENT_TIMESTAMP(6)',onUpdate: 'CURRENT_TIMESTAMP(6)'})
    updatedAt:Date;

    @DeleteDateColumn({name:'deleted_at',type:'timestamp'})
    deletedAt:Date;
}
