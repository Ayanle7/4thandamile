from collections import OrderedDict
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination

class CustomPagination(PageNumberPagination):
    page_size = 10  # optional, or allow it to be set in the request

    def get_paginated_response(self, data):
        return Response(
            OrderedDict([
                ("links", {
                    "next": self.get_next_link(),
                    "previous": self.get_previous_link(),
                }),
                ("count", self.page.paginator.count),
                ("results", data),
            ])
        )