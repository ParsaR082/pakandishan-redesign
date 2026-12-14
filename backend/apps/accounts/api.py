from django.contrib.auth import authenticate, login, logout
from django.http import HttpRequest
from ninja import Router, Schema

router = Router(tags=["Auth"])


class LoginIn(Schema):
    username: str
    password: str


class UserOut(Schema):
    id: int
    username: str
    email: str
    is_superuser: bool
    roles: list[str]


class MessageOut(Schema):
    detail: str


@router.post("/login", response={200: UserOut, 401: MessageOut})
def auth_login(request: HttpRequest, payload: LoginIn):
    user = authenticate(request, username=payload.username, password=payload.password)
    if user is None or not user.is_active:
        return 401, {"detail": "Invalid credentials or inactive account."}
    login(request, user)
    return 200, {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "is_superuser": user.is_superuser,
        "roles": list(user.groups.values_list("name", flat=True)),
    }


@router.post("/logout", response=MessageOut)
def auth_logout(request: HttpRequest):
    logout(request)
    return {"detail": "Logged out."}


@router.get("/me", response={200: UserOut, 401: MessageOut})
def auth_me(request: HttpRequest):
    user = request.user
    if not user or not user.is_authenticated:
        return 401, {"detail": "Authentication required."}
    return 200, {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "is_superuser": user.is_superuser,
        "roles": list(user.groups.values_list("name", flat=True)),
    }
