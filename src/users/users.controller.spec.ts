import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthService } from './auth.service';
import { User } from './user.entity';
import { NotFoundException } from '@nestjs/common';
import { DeleteResult } from 'typeorm';

describe('UsersController', () => {
  let controller: UsersController;
  let fakeUsersService: Partial<UsersService>;
  let fakeAuthService: Partial<AuthService>;

  beforeEach(async () => {
    fakeUsersService = {
      findById: (id: number) => {
        return Promise.resolve({
          id,
          email: 'asdf@asdf.com',
          password: 'asdf',
        } as User);
      },
      findAll: () => {
        return Promise.resolve([
          { id: 1, email: 'asdf@asdf.com', password: 'asdf' } as User,
        ]);
      },
      deleteById: (id: number) => {
        return Promise.resolve({
          affected: 1,
          raw: [],
        } as DeleteResult);
      },
    };

    fakeAuthService = {
      signup: (email: string, password: string) => {
        return Promise.resolve({ id: 1, email, password } as User);
      },
      signin: (email: string, password: string) => {
        return Promise.resolve({ id: 1, email, password } as User);
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: fakeUsersService,
        },
        {
          provide: AuthService,
          useValue: fakeAuthService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAllUsers returns a list of users', async () => {
    const users = await controller.findAllUsers();
    expect(users.length).toEqual(1);
    expect(users[0].email).toEqual('asdf@asdf.com');
  });

  it('getUser returns a single user with the given id', async () => {
    const user = await controller.getUser(1);
    expect(user).toBeDefined();
    expect(user!.id).toEqual(1);
  });

  it('getUser throws an error if user with given id is not found', async () => {
    fakeUsersService.findById = () => {
      throw new NotFoundException('user not found');
    };

    await expect(controller.getUser(1)).rejects.toThrow(NotFoundException);
  });

  it('signin updates session object and returns user', async () => {
    const session = { userId: -10 };
    const user = await controller.signin(
      { email: 'asdf@asdf.com', password: 'asdf' },
      session,
    );

    expect(user.id).toEqual(1);
    expect(session.userId).toEqual(1);
  });

  it('signup creates a new user and updates session', async () => {
    const session = { userId: null };
    const user = await controller.signup(
      { email: 'test@test.com', password: 'password123' },
      session,
    );

    expect(user.id).toBeDefined();
    expect(user.email).toEqual('test@test.com');
    expect(session.userId).toEqual(1);
  });

  it('signOut clears the session userId', () => {
    const session = { userId: 1 };
    controller.signOut(session);
    expect(session.userId).toBeNull();
  });

  it('deleteById removes a user', async () => {
    const result = await controller.deleteById(1);
    expect(result.affected).toEqual(1);
  });

  it('updateUser updates user properties', async () => {
    const result = await controller.updateUser(1, {
      email: 'newemail@test.com',
      password: 'newpassword123',
    });
    expect(result.id).toEqual(1);
  });
});
